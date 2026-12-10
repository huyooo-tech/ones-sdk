import type { Api as BillingApi } from './generated'
import { createApiClient as createRawApiClient } from './generated'

export const BILLING_PROD_ORIGIN = 'https://billing.huyooo.com' as const
export const BILLING_RESTFUL_PREFIX = '/billingRestfulApi' as const
export const BILLING_PROD_API_BASE = `${BILLING_PROD_ORIGIN}${BILLING_RESTFUL_PREFIX}` as const

export type Api = BillingApi
export type { BillingApi }
export type ApiClientType = ReturnType<typeof createRawApiClient>
export type BillingApiClient = ApiClientType

export const createApiClient = createRawApiClient
export const createBillingApiClient = createRawApiClient
