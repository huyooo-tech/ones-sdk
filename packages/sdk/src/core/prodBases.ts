import { AI_PROD_API_BASE, AI_PROD_ORIGIN, AI_RESTFUL_PREFIX } from '@huyooo/ai-api'
import { AUTH_PROD_API_BASE, AUTH_PROD_ORIGIN, AUTH_RESTFUL_PREFIX } from '@huyooo/auth-api'
import { BILLING_PROD_API_BASE, BILLING_PROD_ORIGIN, BILLING_RESTFUL_PREFIX } from '@huyooo/billing-api'
import { LOG_PROD_API_BASE, LOG_PROD_ORIGIN, LOG_RESTFUL_PREFIX } from '@huyooo/log-api'
import { ONES_PROD_API_BASE as ONES_SERVICE_PROD_API_BASE, ONES_PROD_ORIGIN, ONES_RESTFUL_PREFIX as ONES_SERVICE_RESTFUL_PREFIX } from '@huyooo/ones-api'
import { WEBHOOK_PROD_API_BASE, WEBHOOK_PROD_ORIGIN, WEBHOOK_RESTFUL_PREFIX } from '@huyooo/webhook-api'

/**
 * ONES production origin map for standalone clients and extensions.
 */
export const ONES_PROD_ORIGINS = {
  ai: AI_PROD_ORIGIN,
  auth: AUTH_PROD_ORIGIN,
  billing: BILLING_PROD_ORIGIN,
  ones: ONES_PROD_ORIGIN,
  log: LOG_PROD_ORIGIN,
  webhook: WEBHOOK_PROD_ORIGIN,
} as const

export const ONES_RESTFUL_PREFIX = {
  ai: AI_RESTFUL_PREFIX,
  auth: AUTH_RESTFUL_PREFIX,
  billing: BILLING_RESTFUL_PREFIX,
  ones: ONES_SERVICE_RESTFUL_PREFIX,
  log: LOG_RESTFUL_PREFIX,
  webhook: WEBHOOK_RESTFUL_PREFIX,
} as const

export type OnesServiceKey = keyof typeof ONES_PROD_ORIGINS

/** Default production API base URLs (e.g. `https://ai.huyooo.com/aiRestfulApi`). */
export const ONES_PROD_API_BASE: Record<OnesServiceKey, string> = {
  ai: AI_PROD_API_BASE,
  auth: AUTH_PROD_API_BASE,
  billing: BILLING_PROD_API_BASE,
  ones: ONES_SERVICE_PROD_API_BASE,
  log: LOG_PROD_API_BASE,
  webhook: WEBHOOK_PROD_API_BASE,
}

/** Return the overridden base URL if provided, otherwise the ONES production URL for `service`. */
export function getOnesApiBase(service: OnesServiceKey, override?: string): string {
  const trimmed = override?.trim()
  if (trimmed) {
    return trimmed.replace(/\/+$/, '')
  }
  return ONES_PROD_API_BASE[service]
}
