import { createApiClient as createAiApiClient } from '@huyooo/ai-api'
import { createApiClient as createAuthApiClient } from '@huyooo/auth-api'
import { createApiClient as createBillingApiClient } from '@huyooo/billing-api'
import { createApiClient as createLogApiClient } from '@huyooo/log-api'
import { createApiClient as createOnesApiClient } from '@huyooo/ones-api'
import { createApiClient as createWebhookApiClient } from '@huyooo/webhook-api'
import { createClient, defineMiddleware, type ApiError } from '@vafast/api-client'
import type {
  AiApiClient,
  AuthApiClient,
  BillingApiClient,
  LogApiClient,
  OnesApiClient,
  WebhookApiClient,
} from './apiClients'
import { UNAUTHORIZED_CODE } from './errors'
import { getOnesApiBase, type OnesServiceKey } from './prodBases'

export interface OnesClients {
  auth: AuthApiClient
  ones: OnesApiClient
  billing: BillingApiClient
  ai: AiApiClient
  log: LogApiClient
  webhook: WebhookApiClient
}

export type OnesCoreClients = Pick<OnesClients, 'ai' | 'ones' | 'billing'>

export interface OnesApiResult<T> {
  data: T | null
  error: ApiError | null
}

export interface CreateOnesClientsOptions {
  /** Tenant / target application ID (`app-id` header). */
  appId: string
  /** Returns current JWT token per request (return `null`/`undefined` when signed out). */
  getToken: () => string | null | undefined
  /** Optional per-service baseURL overrides (defaults to production URLs). */
  bases?: Partial<Record<OnesServiceKey, string>>
  /** Request timeout in milliseconds. Defaults to `30000`. */
  timeout?: number
  /** Invoked when a service responds with HTTP 401. */
  onUnauthorized?: () => void
}

function buildLightweightHttpClient(baseURL: string, options: CreateOnesClientsOptions) {
  const appId = options.appId?.trim()
  if (!appId) {
    throw new Error('createOnesClients: `appId` is required and cannot be empty')
  }

  const headerMiddleware = defineMiddleware(async (ctx, next) => {
    if (!ctx.headers.has('app-id')) {
      ctx.headers.set('app-id', appId)
    }
    const token = options.getToken()
    if (token && !ctx.headers.has('authorization')) {
      ctx.headers.set('authorization', `Bearer ${token}`)
    }
    const response = await next()
    if ((response.status === UNAUTHORIZED_CODE || response.error?.code === UNAUTHORIZED_CODE) && options.onUnauthorized) {
      options.onUnauthorized()
    }
    return response
  }, { name: 'ones-lightweight-auth' })

  return createClient({
    baseURL,
    timeout: options.timeout ?? 30_000,
  }).use(headerMiddleware)
}

/**
 * Create all 6 typed ONES service clients using production URLs by default.
 * Drop-in replacement for legacy `@huyooo/ones-api` aggregate client.
 */
export function createOnesClients(options: CreateOnesClientsOptions): OnesClients {
  return {
    auth: createAuthApiClient(buildLightweightHttpClient(getOnesApiBase('auth', options.bases?.auth), options)),
    ones: createOnesApiClient(buildLightweightHttpClient(getOnesApiBase('ones', options.bases?.ones), options)),
    billing: createBillingApiClient(buildLightweightHttpClient(getOnesApiBase('billing', options.bases?.billing), options)),
    ai: createAiApiClient(buildLightweightHttpClient(getOnesApiBase('ai', options.bases?.ai), options)),
    log: createLogApiClient(buildLightweightHttpClient(getOnesApiBase('log', options.bases?.log), options)),
    webhook: createWebhookApiClient(buildLightweightHttpClient(getOnesApiBase('webhook', options.bases?.webhook), options)),
  }
}

/**
 * Create the core subset (`ai`, `ones`, `billing`) commonly used by extensions and scripts.
 */
export function createOnesCoreClients(options: CreateOnesClientsOptions): OnesCoreClients {
  return {
    ai: createAiApiClient(buildLightweightHttpClient(getOnesApiBase('ai', options.bases?.ai), options)),
    ones: createOnesApiClient(buildLightweightHttpClient(getOnesApiBase('ones', options.bases?.ones), options)),
    billing: createBillingApiClient(buildLightweightHttpClient(getOnesApiBase('billing', options.bases?.billing), options)),
  }
}
