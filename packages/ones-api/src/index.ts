import type { Api as OnesApi } from './generated'
import { createApiClient as createRawApiClient } from './generated'

export const ONES_PROD_ORIGIN = 'https://ones.huyooo.com' as const
export const ONES_RESTFUL_PREFIX = '/onesRestfulApi' as const
export const ONES_PROD_API_BASE = `${ONES_PROD_ORIGIN}${ONES_RESTFUL_PREFIX}` as const

export type Api = OnesApi
export type { OnesApi }
export type ApiClientType = ReturnType<typeof createRawApiClient>
export type OnesApiClient = ApiClientType

export const createApiClient = createRawApiClient
export const createOnesApiClient = createRawApiClient
