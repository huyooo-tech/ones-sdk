import { createClient, type Client } from '@vafast/api-client'
import type { ResolvedOnesConfig } from '../types/config'
import type { OnesMiddlewareBundle } from './middlewares'
import { createApiClient as createAiClient } from '../types/api/ai.generated'
import { createApiClient as createAuthClient } from '../types/api/auth.generated'
import { createApiClient as createBillingClient } from '../types/api/billing.generated'
import { createApiClient as createLogClient } from '../types/api/log.generated'
import { createApiClient as createOnesClient } from '../types/api/ones.generated'
import { createApiClient as createWebhookClient } from '../types/api/webhook.generated'

export type AuthApiClient = ReturnType<typeof createAuthClient>
export type OnesApiClient = ReturnType<typeof createOnesClient>
export type BillingApiClient = ReturnType<typeof createBillingClient>
export type LogApiClient = ReturnType<typeof createLogClient>
export type AiApiClient = ReturnType<typeof createAiClient>
export type WebhookApiClient = ReturnType<typeof createWebhookClient>

export interface OnesServiceClients {
  auth: AuthApiClient
  ones: OnesApiClient
  billing: BillingApiClient
  log: LogApiClient
  ai: AiApiClient
  webhook: WebhookApiClient
}

export interface OnesApiClients extends OnesServiceClients {
  raw: {
    auth: Client
    ones: Client
    billing: Client
    log: Client
    ai: Client
    webhook: Client
  }
  /** Build an isolated set of clients targeting a specific `appId` (and optional `organizationId`). */
  forApp(appId: string, organizationId?: string): OnesServiceClients
}

function buildClients(
  config: ResolvedOnesConfig,
  middlewares: OnesMiddlewareBundle,
  override?: { appId?: string; organizationId?: string },
) {
  const wrap = (baseURL: string) => {
    let client = createClient({ baseURL, timeout: config.timeout })
    if (override?.appId) {
      client = client.use(middlewares.createAppIdMiddleware(override.appId))
    }
    if (override?.organizationId) {
      client = client.use(middlewares.createOrganizationMiddleware(override.organizationId))
    }
    return middlewares.applyToClient(client)
  }

  const raw = {
    auth: wrap(config.endpoints.auth),
    ones: wrap(config.endpoints.ones),
    billing: wrap(config.endpoints.billing),
    log: wrap(config.endpoints.log),
    ai: wrap(config.endpoints.ai),
    webhook: wrap(config.endpoints.webhook),
  }

  return {
    raw,
    auth: createAuthClient(raw.auth),
    ones: createOnesClient(raw.ones),
    billing: createBillingClient(raw.billing),
    log: createLogClient(raw.log),
    ai: createAiClient(raw.ai),
    webhook: createWebhookClient(raw.webhook),
  }
}

/**
 * Create typed API clients for all 6 ONES backend services using the resolved SDK runtime.
 */
export function createOnesApiClients(
  config: ResolvedOnesConfig,
  middlewares: OnesMiddlewareBundle,
): OnesApiClients {
  const base = buildClients(config, middlewares)
  return {
    ...base,
    forApp(appId: string, organizationId?: string): OnesServiceClients {
      const scoped = buildClients(config, middlewares, { appId, organizationId })
      return {
        auth: scoped.auth,
        ones: scoped.ones,
        billing: scoped.billing,
        log: scoped.log,
        ai: scoped.ai,
        webhook: scoped.webhook,
      }
    },
  }
}
