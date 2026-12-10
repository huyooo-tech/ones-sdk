import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  NEED_BIND_PHONE_CODE,
  ONES_PROD_API_BASE,
  SERVICE_ACCESS_WAITLISTED_CODE,
  TOKEN_EXPIRED_CODE,
  createMemoryTokenStorage,
  createOnesCoreClients,
  createOnesSDK,
  getOnesApiBase,
} from '../src'

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  })
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('createOnesSDK core runtime', () => {
  it('validates appId and resolves baseUrl + custom endpoint overrides', () => {
    expect(() => createOnesSDK({ appId: '   ' })).toThrow(/appId/)

    const sdk = createOnesSDK({
      appId: 'app-123',
      organizationId: 'org-9',
      baseUrl: 'https://api.example.com/',
      endpoints: {
        auth: 'https://auth.custom.dev/',
      },
      fetch: vi.fn<typeof fetch>(),
    })

    expect(sdk.config.appId).toBe('app-123')
    expect(sdk.config.organizationId).toBe('org-9')
    expect(sdk.config.endpoints).toEqual({
      auth: 'https://auth.custom.dev',
      ones: 'https://api.example.com/onesRestfulApi',
      billing: 'https://api.example.com/billingRestfulApi',
      log: 'https://api.example.com/logRestfulApi',
      ai: 'https://api.example.com/aiRestfulApi',
      webhook: 'https://api.example.com/webhookRestfulApi',
    })
  })

  it('injects runtime headers and isolates multi-instance token storage', async () => {
    const seenHeaders: Array<Record<string, string>> = []
    const fetchMock = vi.fn<typeof fetch>(async (input) => {
      const req = input as Request
      seenHeaders.push({
        appId: req.headers.get('app-id') || '',
        clientKey: req.headers.get('client-key') || '',
        platform: req.headers.get('x-platform') || '',
        version: req.headers.get('x-app-version') || '',
        auth: req.headers.get('authorization') || '',
      })
      return jsonResponse({ id: 'user-1' })
    })
    vi.stubGlobal('fetch', fetchMock)

    const sdkA = createOnesSDK({
      appId: 'app-a',
      clientKey: 'desktop',
      platform: 'darwin',
      appVersion: '2.1.0',
      baseUrl: 'https://api.example.com',
      storage: createMemoryTokenStorage({ accessToken: 'tok-a' }),
      fetch: fetchMock,
    })

    const sdkB = createOnesSDK({
      appId: 'app-b',
      baseUrl: 'https://api.example.com',
      storage: createMemoryTokenStorage({ accessToken: 'tok-b' }),
      fetch: fetchMock,
    })

    await sdkA.auth.getProfile()
    await sdkB.auth.getProfile()

    expect(seenHeaders).toEqual([
      {
        appId: 'app-a',
        clientKey: 'desktop',
        platform: 'darwin',
        version: '2.1.0',
        auth: 'Bearer tok-a',
      },
      {
        appId: 'app-b',
        clientKey: 'web',
        platform: 'node',
        version: '',
        auth: 'Bearer tok-b',
      },
    ])
  })

  it('deduplicates concurrent 40101 token refreshes (single-flight) and replays queued requests', async () => {
    let refreshCount = 0
    const authHeadersPerAttempt: string[] = []

    const fetchMock = vi.fn<typeof fetch>(async (input, init) => {
      const url = input instanceof Request ? input.url : String(input)
      if (url.endsWith('/auth/refresh')) {
        refreshCount += 1
        expect(JSON.parse(String(init?.body))).toEqual({ refreshToken: 'rt-initial' })
        return jsonResponse({ jwtToken: 'jwt-fresh', refreshToken: 'rt-fresh' })
      }

      const req = input as Request
      const authHeader = req.headers.get('authorization') || ''
      authHeadersPerAttempt.push(authHeader)

      if (authHeader === 'Bearer jwt-expired') {
        return jsonResponse({ code: TOKEN_EXPIRED_CODE, message: 'token expired' }, 401)
      }
      return jsonResponse({ ok: true, path: new URL(url).pathname })
    })
    vi.stubGlobal('fetch', fetchMock)

    const storage = createMemoryTokenStorage({
      accessToken: 'jwt-expired',
      refreshToken: 'rt-initial',
    })

    const sdk = createOnesSDK({
      appId: 'app-refresh',
      baseUrl: 'https://api.example.com',
      storage,
      fetch: fetchMock,
    })

    const [res1, res2] = await Promise.all([
      sdk.api.ones.repositories.find.post({ current: 1, pageSize: 10, where: {} }),
      sdk.api.billing.products.options.post(),
    ])

    expect(refreshCount).toBe(1)
    expect(res1.error).toBeNull()
    expect(res2.error).toBeNull()
    expect(storage.getAccessToken()).toBe('jwt-fresh')
    expect(storage.getRefreshToken()).toBe('rt-fresh')
    expect(authHeadersPerAttempt.filter(h => h === 'Bearer jwt-fresh')).toHaveLength(2)
  })

  it('resets storage quietly on bootstrap 401 and emits unauthorized on normal 401', async () => {
    const fetchMock = vi.fn<typeof fetch>(async () => jsonResponse({ code: 401, message: 'unauthorized' }, 401))
    vi.stubGlobal('fetch', fetchMock)

    const onUnauthorized = vi.fn()
    const onSignOut = vi.fn()
    const storage = createMemoryTokenStorage({ accessToken: 'stale-jwt', refreshToken: 'stale-rt' })

    const sdk = createOnesSDK({
      appId: 'app-auth',
      baseUrl: 'https://api.example.com',
      storage,
      fetch: fetchMock,
      hooks: {
        onUnauthorized,
        onSignOut,
      },
    })

    // Bootstrap route (/users/profile) should clear session quietly without unauthorized prompt
    await sdk.auth.getProfile()
    expect(storage.getAccessToken()).toBeNull()
    expect(onSignOut).toHaveBeenCalledTimes(1)
    expect(onUnauthorized).not.toHaveBeenCalled()

    // Normal protected route should emit unauthorized
    storage.setAccessToken('bad-jwt')
    await sdk.api.ones.repositories.find.post({ current: 1, pageSize: 10, where: {} })
    expect(onUnauthorized).toHaveBeenCalledTimes(1)
    expect(storage.getAccessToken()).toBeNull()
  })

  it('throttles needBindPhone notifications and emits waitlisted/error events', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-10T10:00:00Z'))

    let mode: 'bind' | 'waitlist' | 'fail' = 'bind'
    const fetchMock = vi.fn<typeof fetch>(async () => {
      if (mode === 'bind') {
        return jsonResponse({ code: NEED_BIND_PHONE_CODE, message: 'NEED_BIND_PHONE' }, 403)
      }
      if (mode === 'waitlist') {
        return jsonResponse({ code: SERVICE_ACCESS_WAITLISTED_CODE, message: 'waitlisted' }, 403)
      }
      return jsonResponse({ code: 500, message: 'boom' }, 500)
    })
    vi.stubGlobal('fetch', fetchMock)

    const onNeedBindPhone = vi.fn()
    const onWaitlisted = vi.fn()
    const onError = vi.fn()

    const sdk = createOnesSDK({
      appId: 'app-events',
      baseUrl: 'https://api.example.com',
      storage: createMemoryTokenStorage(),
      fetch: fetchMock,
      hooks: {
        onNeedBindPhone,
        onWaitlisted,
        onError,
      },
    })

    await sdk.api.ai.models.find.post({ current: 1, pageSize: 10, where: {} })
    await sdk.api.ai.models.find.post({ current: 1, pageSize: 10, where: {} })
    expect(onNeedBindPhone).toHaveBeenCalledTimes(1)

    vi.advanceTimersByTime(3100)
    await sdk.api.ai.models.find.post({ current: 1, pageSize: 10, where: {} })
    expect(onNeedBindPhone).toHaveBeenCalledTimes(2)

    mode = 'waitlist'
    await sdk.api.ai.models.find.post({ current: 1, pageSize: 10, where: {} })
    expect(onWaitlisted).toHaveBeenCalledTimes(1)

    mode = 'fail'
    await sdk.api.ones.repositories.find.post({ current: 1, pageSize: 10, where: {} })
    const lastErr = onError.mock.calls.at(-1)?.[0]
    expect(lastErr?.silent).toBe(false)
    expect(lastErr?.userMessage).toBe('boom')
  })

  it('supports production defaults and lightweight createOnesCoreClients (ones-api replacement)', async () => {
    expect(getOnesApiBase('ai')).toBe(ONES_PROD_API_BASE.ai)
    expect(getOnesApiBase('ai', 'http://localhost:9007/aiRestfulApi/')).toBe('http://localhost:9007/aiRestfulApi')

    const prodSdk = createOnesSDK({
      appId: 'app-prod',
      useProdDefaults: true,
      endpoints: { auth: 'http://localhost:9003/authRestfulApi' },
      fetch: vi.fn<typeof fetch>(),
    })
    expect(prodSdk.config.endpoints.auth).toBe('http://localhost:9003/authRestfulApi')
    expect(prodSdk.config.endpoints.ones).toBe('https://ones.huyooo.com/onesRestfulApi')

    const calls: Array<{ url: string; appId: string; auth: string }> = []
    const fetchMock = vi.fn<typeof fetch>(async (input) => {
      const req = input as Request
      calls.push({
        url: req.url,
        appId: req.headers.get('app-id') || '',
        auth: req.headers.get('authorization') || '',
      })
      if (req.url.includes('/billingRestfulApi/')) {
        return jsonResponse({ code: 401, message: 'unauthorized' }, 401)
      }
      return jsonResponse({ ok: true })
    })
    vi.stubGlobal('fetch', fetchMock)

    const onUnauthorized = vi.fn()
    const clients = createOnesCoreClients({
      appId: 'app-ext',
      getToken: () => 'ext-jwt',
      bases: { ones: 'http://localhost:9002/onesRestfulApi' },
      onUnauthorized,
    })

    await clients.ai.models.find.post({ current: 1, pageSize: 10, where: {} })
    await clients.ones.repositories.find.post({ current: 1, pageSize: 10, where: {} })
    await clients.billing.products.options.post()

    expect(calls[0]).toEqual({
      url: 'https://ai.huyooo.com/aiRestfulApi/models/find',
      appId: 'app-ext',
      auth: 'Bearer ext-jwt',
    })
    expect(calls[1].url).toBe('http://localhost:9002/onesRestfulApi/repositories/find')
    expect(onUnauthorized).toHaveBeenCalledTimes(1)
  })
})
