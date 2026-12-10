import type { Api as WebhookApi } from './generated'
import { createApiClient as createRawApiClient } from './generated'

export const WEBHOOK_PROD_ORIGIN = 'https://webhook.huyooo.com' as const
export const WEBHOOK_RESTFUL_PREFIX = '/webhookRestfulApi' as const
export const WEBHOOK_PROD_API_BASE = `${WEBHOOK_PROD_ORIGIN}${WEBHOOK_RESTFUL_PREFIX}` as const

export type Api = WebhookApi
export type { WebhookApi }
export type ApiClientType = ReturnType<typeof createRawApiClient>
export type WebhookApiClient = ApiClientType

export const createApiClient = createRawApiClient
export const createWebhookApiClient = createRawApiClient
