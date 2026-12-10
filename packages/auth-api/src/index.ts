import type { Api as AuthApi } from './generated'
import { createApiClient as createRawApiClient } from './generated'

export const AUTH_PROD_ORIGIN = 'https://auth.huyooo.com' as const
export const AUTH_RESTFUL_PREFIX = '/authRestfulApi' as const
export const AUTH_PROD_API_BASE = `${AUTH_PROD_ORIGIN}${AUTH_RESTFUL_PREFIX}` as const

export type Api = AuthApi
export type { AuthApi }
export type ApiClientType = ReturnType<typeof createRawApiClient>
export type AuthApiClient = ApiClientType

export const createApiClient = createRawApiClient
export const createAuthApiClient = createRawApiClient
