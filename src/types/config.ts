export type OnesClientKey = 'web' | 'desktop' | 'ios' | 'android' | 'mini_program' | (string & {})

export type OnesPlatform =
  | 'browser'
  | 'darwin'
  | 'win32'
  | 'linux'
  | 'ios'
  | 'android'
  | 'weixin'
  | 'alipay'
  | 'douyin'
  | 'baidu'
  | 'qq'
  | 'kuaishou'
  | 'node'
  | (string & {})

export interface OnesEndpoints {
  auth?: string
  ones?: string
  billing?: string
  log?: string
  ai?: string
  webhook?: string
}

export interface ResolvedOnesEndpoints {
  readonly auth: string
  readonly ones: string
  readonly billing: string
  readonly log: string
  readonly ai: string
  readonly webhook: string
}

/**
 * Pluggable token persistence layer so consumers can use localStorage,
 * cookies, Electron safeStorage, memory, or custom async/sync vaults.
 */
export interface TokenStorage {
  getAccessToken(): string | null
  setAccessToken(token: string | null): void
  getRefreshToken(): string | null
  setRefreshToken(token: string | null): void
  clear(): void
}

export interface AuthSessionSnapshot {
  jwtToken: string
  refreshToken?: string | null
  userId?: string | null
  appId?: string | null
  needBindIdentity?: boolean
  needBindPhone?: boolean
  [key: string]: unknown
}

export interface ResolvedOnesError {
  code: number | string
  message: string
  userMessage: string
  type: 'network' | 'timeout' | 'abort' | 'server' | 'parse' | 'unknown'
  method: string
  path: string
  status?: number
  silent: boolean
  raw: unknown
}

export interface OnesSDKHooks {
  onUnauthorized?: () => void
  onNeedBindPhone?: () => void
  onWaitlisted?: () => void
  onError?: (error: ResolvedOnesError) => void
  onSignIn?: (session: AuthSessionSnapshot) => void | Promise<void>
  onSignOut?: () => void | Promise<void>
}

export interface CreateOnesSDKOptions {
  /** Target ONES application ID (required). */
  appId: string
  /** Optional organization ID injected as `organization-id` header when present. */
  organizationId?: string
  /** Client type header (`client-key`). Defaults to `'web'`. */
  clientKey?: OnesClientKey
  /** Platform header (`x-platform`). Auto-detected (`'browser'` or `'node'`) if omitted. */
  platform?: OnesPlatform
  /** Optional application version injected as `x-app-version`. */
  appVersion?: string
  /**
   * Optional root origin (e.g. `'https://api.huyooo.com'`) prepended to default
   * `/authRestfulApi`, `/onesRestfulApi`, etc. Ignored per service when `endpoints` specifies a URL.
   */
  baseUrl?: string
  /** Per-service endpoint overrides. */
  endpoints?: OnesEndpoints
  /** Request timeout in milliseconds. Defaults to `30000`. */
  timeout?: number
  /** Custom token storage backend. Defaults to `localStorage` in browsers and in-memory in Node/SSR. */
  storage?: TokenStorage
  /** Custom fetch implementation used for token refresh requests (defaults to `globalThis.fetch`). */
  fetch?: typeof globalThis.fetch
  /** Optional lifecycle hooks (equivalent to subscribing on `sdk.on(...)`). */
  hooks?: OnesSDKHooks
}

export interface ResolvedOnesConfig {
  readonly appId: string
  readonly organizationId?: string
  readonly clientKey: string
  readonly platform: string
  readonly appVersion?: string
  readonly endpoints: ResolvedOnesEndpoints
  readonly timeout: number
  readonly fetch: typeof globalThis.fetch
}

const DEFAULT_PREFIXES = {
  auth: '/authRestfulApi',
  ones: '/onesRestfulApi',
  billing: '/billingRestfulApi',
  log: '/logRestfulApi',
  ai: '/aiRestfulApi',
  webhook: '/webhookRestfulApi',
} as const

function joinEndpoint(baseUrl: string, override: string | undefined, defaultPrefix: string): string {
  const target = (override ?? defaultPrefix).trim()
  if (!baseUrl) {
    return target.replace(/\/+$/, '') || defaultPrefix
  }
  if (/^https?:\/\//i.test(target)) {
    return target.replace(/\/+$/, '')
  }
  const cleanBase = baseUrl.replace(/\/+$/, '')
  const cleanPath = target.startsWith('/') ? target : `/${target}`
  return `${cleanBase}${cleanPath}`.replace(/\/+$/, '')
}

function detectDefaultPlatform(): string {
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    return 'browser'
  }
  return 'node'
}

/** Validate and normalize SDK initialization options. */
export function resolveOnesConfig(options: CreateOnesSDKOptions): ResolvedOnesConfig {
  const appId = options.appId?.trim()
  if (!appId) {
    throw new Error('createOnesSDK: `appId` is required and cannot be empty')
  }

  const clientKey = (options.clientKey ?? 'web').trim()
  if (!clientKey) {
    throw new Error('createOnesSDK: `clientKey` cannot be empty')
  }

  const platform = (options.platform ?? detectDefaultPlatform()).trim()
  if (!platform) {
    throw new Error('createOnesSDK: `platform` cannot be empty')
  }

  const baseUrl = options.baseUrl?.trim() ?? ''
  const endpointsInput = options.endpoints ?? {}

  const fetchImpl = options.fetch ?? globalThis.fetch
  if (typeof fetchImpl !== 'function') {
    throw new Error('createOnesSDK: global `fetch` is unavailable; please provide `options.fetch`')
  }

  return Object.freeze({
    appId,
    organizationId: options.organizationId?.trim() || undefined,
    clientKey,
    platform,
    appVersion: options.appVersion?.trim() || undefined,
    endpoints: Object.freeze({
      auth: joinEndpoint(baseUrl, endpointsInput.auth, DEFAULT_PREFIXES.auth),
      ones: joinEndpoint(baseUrl, endpointsInput.ones, DEFAULT_PREFIXES.ones),
      billing: joinEndpoint(baseUrl, endpointsInput.billing, DEFAULT_PREFIXES.billing),
      log: joinEndpoint(baseUrl, endpointsInput.log, DEFAULT_PREFIXES.log),
      ai: joinEndpoint(baseUrl, endpointsInput.ai, DEFAULT_PREFIXES.ai),
      webhook: joinEndpoint(baseUrl, endpointsInput.webhook, DEFAULT_PREFIXES.webhook),
    }),
    timeout: options.timeout ?? 30_000,
    fetch: fetchImpl,
  })
}
