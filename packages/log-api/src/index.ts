import type { Api as LogApi } from './generated'
import { createApiClient as createRawApiClient } from './generated'

export const LOG_PROD_ORIGIN = 'https://log.huyooo.com' as const
export const LOG_RESTFUL_PREFIX = '/logRestfulApi' as const
export const LOG_PROD_API_BASE = `${LOG_PROD_ORIGIN}${LOG_RESTFUL_PREFIX}` as const

export type Api = LogApi
export type { LogApi }
export type ApiClientType = ReturnType<typeof createRawApiClient>
export type LogApiClient = ApiClientType

export const createApiClient = createRawApiClient
export const createLogApiClient = createRawApiClient
