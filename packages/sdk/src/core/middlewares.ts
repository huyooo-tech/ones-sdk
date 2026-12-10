import {
  defineMiddleware,
  type ApiError,
  type Client,
  type NamedMiddleware,
  type RequestConfig,
  type RequestContext,
  type ResponseContext,
} from '@vafast/api-client'
import type { ResolvedOnesConfig, TokenStorage } from '../types/config'
import type { OnesEventEmitter } from './events'
import {
  PHONE_BINDING_THROTTLE_MS,
  TOKEN_EXPIRED_CODE,
  UNAUTHORIZED_CODE,
  buildResolvedError,
  isBootstrapPath,
  isNeedBindPhoneError,
  isServiceAccessWaitlistedError,
  isTransientNetworkError,
} from './errors'

const REFRESH_RETRIED_META_KEY = '__onesRefreshRetried'

export interface OnesMiddlewareBundle {
  appHeadersMiddleware: NamedMiddleware
  tokenMiddleware: NamedMiddleware
  errorEventMiddleware: NamedMiddleware
  createTokenRefreshMiddleware(client: Client): NamedMiddleware
  applyToClient(client: Client): Client
  createAppIdMiddleware(appId: string): NamedMiddleware
  createOrganizationMiddleware(organizationId: string): NamedMiddleware
}

function isUnauthorizedResponse(response: ResponseContext<unknown>): boolean {
  return response.status === UNAUTHORIZED_CODE || response.error?.code === UNAUTHORIZED_CODE
}

function isSessionUnauthorized(response: ResponseContext<unknown>): boolean {
  return isUnauthorizedResponse(response) && response.error?.code !== TOKEN_EXPIRED_CODE
}

function shouldSilenceError(ctx: RequestContext, error: ApiError): boolean {
  if (ctx.meta.get('silentError') === true) {
    return true
  }
  if (isBootstrapPath(ctx.path) && isTransientNetworkError(error)) {
    return true
  }
  return false
}

/**
 * Create isolated request/response middlewares bound to a single SDK instance's
 * config, storage, and event emitter.
 */
export function createOnesMiddlewares(
  config: ResolvedOnesConfig,
  storage: TokenStorage,
  events: OnesEventEmitter,
): OnesMiddlewareBundle {
  let refreshPromise: Promise<string> | null = null
  let lastPhoneBindingEmitAt = 0

  function clearTokensAndNotify(emitUnauthorized: boolean): void {
    storage.clear()
    events.emit('sessionChange', { jwtToken: null, refreshToken: null })
    events.emit('signOut')
    if (emitUnauthorized) {
      events.emit('unauthorized')
    }
  }

  async function requestNewAccessToken(): Promise<string> {
    const refreshToken = storage.getRefreshToken()
    if (!refreshToken) {
      throw new Error('No refresh token available')
    }

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'app-id': config.appId,
      'client-key': config.clientKey,
      'x-platform': config.platform,
    }
    if (config.appVersion) {
      headers['x-app-version'] = config.appVersion
    }
    if (config.organizationId) {
      headers['organization-id'] = config.organizationId
    }

    const response = await config.fetch(`${config.endpoints.auth}/auth/refresh`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ refreshToken }),
    })

    const data = (await response.json()) as {
      jwtToken?: string
      refreshToken?: string
      message?: string
    }

    if (response.ok && data?.jwtToken) {
      storage.setAccessToken(data.jwtToken)
      if (data.refreshToken) {
        storage.setRefreshToken(data.refreshToken)
      }
      events.emit('sessionChange', {
        jwtToken: data.jwtToken,
        refreshToken: data.refreshToken ?? storage.getRefreshToken(),
      })
      return data.jwtToken
    }

    throw new Error(data?.message || 'Token refresh failed')
  }

  function ensureRefreshedToken(): Promise<string> {
    if (!refreshPromise) {
      refreshPromise = requestNewAccessToken().finally(() => {
        refreshPromise = null
      })
    }
    return refreshPromise
  }

  const appHeadersMiddleware = defineMiddleware(async (ctx, next) => {
    if (!ctx.headers.has('app-id')) {
      ctx.headers.set('app-id', config.appId)
    }
    if (!ctx.headers.has('client-key')) {
      ctx.headers.set('client-key', config.clientKey)
    }
    if (!ctx.headers.has('x-platform')) {
      ctx.headers.set('x-platform', config.platform)
    }
    if (config.appVersion && !ctx.headers.has('x-app-version')) {
      ctx.headers.set('x-app-version', config.appVersion)
    }
    if (config.organizationId && !ctx.headers.has('organization-id')) {
      ctx.headers.set('organization-id', config.organizationId)
    }
    return next()
  }, { name: 'ones-app-headers' })

  const tokenMiddleware = defineMiddleware(async (ctx, next) => {
    const jwtToken = storage.getAccessToken()
    if (jwtToken && !ctx.headers.has('authorization')) {
      ctx.headers.set('authorization', `Bearer ${jwtToken}`)
    }
    return next()
  }, { name: 'ones-token' })

  function createTokenRefreshMiddleware(client: Client): NamedMiddleware {
    return defineMiddleware(async (ctx, next) => {
      const response = await next()
      if (
        response.error?.code !== TOKEN_EXPIRED_CODE
        || ctx.meta.get(REFRESH_RETRIED_META_KEY) === true
      ) {
        return response
      }

      try {
        const newToken = await ensureRefreshedToken()
        const replayConfig: RequestConfig = {
          ...ctx.config,
          headers: {
            ...ctx.config?.headers,
            authorization: `Bearer ${newToken}`,
          },
          meta: {
            ...ctx.config?.meta,
            [REFRESH_RETRIED_META_KEY]: true,
          },
        }
        const replayed = await client.request(ctx.method, ctx.path, ctx.body, replayConfig)
        return {
          request: ctx,
          raw: null,
          data: replayed.data,
          error: replayed.error,
          status: replayed.error
            ? (typeof replayed.error.code === 'number' ? replayed.error.code : 500)
            : 200,
        }
      }
      catch {
        clearTokensAndNotify(true)
        return response
      }
    }, { name: 'ones-token-refresh' })
  }

  const errorEventMiddleware = defineMiddleware(async (ctx, next) => {
    const response = await next()

    if (isSessionUnauthorized(response)) {
      clearTokensAndNotify(!isBootstrapPath(ctx.path))
      return response
    }

    if (isServiceAccessWaitlistedError(response.error)) {
      events.emit('waitlisted')
      return response
    }

    if (isNeedBindPhoneError(response.error)) {
      const now = Date.now()
      if (now - lastPhoneBindingEmitAt >= PHONE_BINDING_THROTTLE_MS) {
        lastPhoneBindingEmitAt = now
        events.emit('needBindPhone')
      }
      if (response.error) {
        events.emit('error', buildResolvedError(response.error, ctx.method, ctx.path, response.status, true))
      }
      return response
    }

    if (response.error && response.error.code !== TOKEN_EXPIRED_CODE) {
      const silent = shouldSilenceError(ctx, response.error)
      events.emit('error', buildResolvedError(response.error, ctx.method, ctx.path, response.status, silent))
    }

    return response
  }, { name: 'ones-error-event' })

  function applyToClient(client: Client): Client {
    return client
      .use(appHeadersMiddleware)
      .use(tokenMiddleware)
      .use(createTokenRefreshMiddleware(client))
      .use(errorEventMiddleware)
  }

  function createAppIdMiddleware(appId: string): NamedMiddleware {
    const trimmed = appId.trim()
    return defineMiddleware(async (ctx, next) => {
      ctx.headers.set('app-id', trimmed)
      return next()
    }, { name: `ones-app-id-${trimmed}` })
  }

  function createOrganizationMiddleware(organizationId: string): NamedMiddleware {
    const trimmed = organizationId.trim()
    return defineMiddleware(async (ctx, next) => {
      ctx.headers.set('organization-id', trimmed)
      return next()
    }, { name: `ones-org-id-${trimmed}` })
  }

  return {
    appHeadersMiddleware,
    tokenMiddleware,
    errorEventMiddleware,
    createTokenRefreshMiddleware,
    applyToClient,
    createAppIdMiddleware,
    createOrganizationMiddleware,
  }
}
