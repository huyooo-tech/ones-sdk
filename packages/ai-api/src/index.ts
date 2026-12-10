import type { Api as AiApi } from './generated'
import { createApiClient as createRawApiClient } from './generated'

export const AI_PROD_ORIGIN = 'https://ai.huyooo.com' as const
export const AI_RESTFUL_PREFIX = '/aiRestfulApi' as const
export const AI_PROD_API_BASE = `${AI_PROD_ORIGIN}${AI_RESTFUL_PREFIX}` as const

export type Api = AiApi
export type { AiApi }
export type ApiClientType = ReturnType<typeof createRawApiClient>
export type AiApiClient = ApiClientType

export const createApiClient = createRawApiClient
export const createAiApiClient = createRawApiClient
