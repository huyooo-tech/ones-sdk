import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  buildLoginIdentitySummary,
  createMemoryTokenStorage,
  createOnesSDK,
  formatMinorAmount,
  getFileCategory,
  getMimeType,
  groupBillingIntervals,
  hideEmail,
  hidePhone,
  selectPlansForInterval,
  type BillingProduct,
} from '../src'
import { createBrowserUploadService } from '../src/upload'

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('auth, billing, upload, and utility modules', () => {
  it('handles signInUnified, consumeOAuthCallback single-flight, and signOut', async () => {
    let exchangeCalls = 0
    const fetchMock = vi.fn<typeof fetch>(async (input) => {
      const url = input instanceof Request ? input.url : String(input)
      if (url.endsWith('/auth/signIn/unified')) {
        return jsonResponse({ jwtToken: 'jwt-1', refreshToken: 'rt-1', userId: 'u-1' })
      }
      if (url.endsWith('/auth/oauth/session/exchange')) {
        exchangeCalls += 1
        return jsonResponse({ jwtToken: 'jwt-oauth', refreshToken: 'rt-oauth', needBindPhone: true })
      }
      if (url.endsWith('/auth/signOut')) {
        return jsonResponse({ ok: true })
      }
      return jsonResponse({})
    })
    vi.stubGlobal('fetch', fetchMock)

    const signInListener = vi.fn()
    const storage = createMemoryTokenStorage()
    const sdk = createOnesSDK({
      appId: 'app-auth',
      baseUrl: 'https://api.example.com',
      storage,
      fetch: fetchMock,
    })
    sdk.on('signIn', signInListener)

    const signInRes = await sdk.auth.signInUnified({
      identifier: 'demo@example.com',
      password: 'secret',
    })
    expect(signInRes.error).toBeNull()
    expect(sdk.auth.getAccessToken()).toBe('jwt-1')
    expect(signInListener).toHaveBeenCalledTimes(1)

    const [cb1, cb2] = await Promise.all([
      sdk.auth.consumeOAuthCallback({ url: 'https://app.example.com/callback?loginCode=code-abc', cleanUrl: false }),
      sdk.auth.consumeOAuthCallback({ url: 'https://app.example.com/callback?loginCode=code-abc', cleanUrl: false }),
    ])
    expect(exchangeCalls).toBe(1)
    expect(cb1?.jwtToken).toBe('jwt-oauth')
    expect(cb2?.needBindPhone).toBe(true)
    expect(sdk.auth.getAccessToken()).toBe('jwt-oauth')

    await sdk.auth.signOut()
    expect(sdk.auth.isAuthenticated()).toBe(false)
    expect(sdk.auth.getRefreshToken()).toBeNull()
  })

  it('groups billing intervals, selects plans, and routes create vs change checkout', async () => {
    const calledUrls: string[] = []
    const fetchMock = vi.fn<typeof fetch>(async (input) => {
      const url = input instanceof Request ? input.url : String(input)
      calledUrls.push(new URL(url).pathname)
      if (url.endsWith('/subscriptions/create')) {
        return jsonResponse({ alipayUrl: 'https://pay.example.com/order-1' })
      }
      if (url.endsWith('/subscriptions/change')) {
        return jsonResponse({ message: '方案已升级' })
      }
      return jsonResponse({})
    })
    vi.stubGlobal('fetch', fetchMock)

    const products: BillingProduct[] = [
      {
        id: 'free',
        name: 'Starter',
        prices: [{ id: 'p-free', type: 'free', currency: 'CNY', unitAmount: 0 }],
      },
      {
        id: 'pro',
        name: 'Pro',
        prices: [
          {
            id: 'p-pro-m',
            type: 'recurring',
            currency: 'CNY',
            unitAmount: 9900,
            interval: 'month',
            intervalCount: 1,
            features: [{ key: 'seats', name: '成员', type: 'quota', value: 10, quotaPeriod: 'month' }],
          },
          {
            id: 'p-pro-y',
            type: 'recurring',
            currency: 'CNY',
            unitAmount: 99000,
            interval: 'year',
            intervalCount: 1,
            metadata: { originalPrice: 118800 },
          },
        ],
      },
    ]

    const tabs = groupBillingIntervals(products)
    expect(tabs).toEqual([
      { value: 'month:1', label: '按月订阅', badge: undefined },
      { value: 'year:1', label: '按年订阅', badge: '最高优惠 ¥198' },
    ])

    const monthlyPlans = selectPlansForInterval(products, 'month')
    expect(monthlyPlans.map(p => p.selectedPrice.id)).toEqual(['p-free', 'p-pro-m'])
    expect(formatMinorAmount(9900)).toBe(99)

    const sdk = createOnesSDK({
      appId: 'app-billing',
      baseUrl: 'https://api.example.com',
      storage: createMemoryTokenStorage({ accessToken: 'jwt' }),
      fetch: fetchMock,
    })

    const created = await sdk.billing.checkoutSubscription({ priceId: 'p-pro-m' })
    expect(created.paymentUrl).toBe('https://pay.example.com/order-1')

    const changed = await sdk.billing.checkoutSubscription({
      priceId: 'p-pro-y',
      currentSubscriptionId: 'sub-1',
    })
    expect(changed.message).toBe('方案已升级')
    expect(calledUrls).toEqual(['/billingRestfulApi/subscriptions/create', '/billingRestfulApi/subscriptions/change'])
  })

  it('uploads via transport, reports progress, registers file, and supports abort', async () => {
    const steps: string[] = []
    const fetchMock = vi.fn<typeof fetch>(async (input) => {
      const url = input instanceof Request ? input.url : String(input)
      steps.push(new URL(url).pathname)
      if (url.endsWith('/files/getKeyAndCredentials')) {
        return jsonResponse({
          Key: 'uploads/a.png',
          Bucket: 'ones-bucket',
          Region: 'ap-beijing',
          TmpSecretId: 'tmp-id',
          TmpSecretKey: 'tmp-key',
          SessionToken: 'sts-token',
          StartTime: 1,
          ExpiredTime: 999999,
        })
      }
      if (url.endsWith('/files/create')) {
        return jsonResponse({ id: 'file-1', key: 'uploads/a.png' })
      }
      if (url.endsWith('/files/update')) {
        return jsonResponse({ id: 'file-1', status: 'success' })
      }
      return jsonResponse({})
    })
    vi.stubGlobal('fetch', fetchMock)

    const sdk = createOnesSDK({
      appId: 'app-upload',
      baseUrl: 'https://api.example.com',
      storage: createMemoryTokenStorage({ accessToken: 'jwt' }),
      fetch: fetchMock,
    })

    const transport = {
      upload: vi.fn(async (input) => {
        input.onProgress?.({ percent: 0.5 })
        input.onProgress?.({ percent: 1 })
        return { ETag: '"123"' }
      }),
    }

    const uploader = createBrowserUploadService(sdk.api, transport)
    const percents: number[] = []
    const fakeFile = new File(['hello'], 'avatar.png', { type: 'image/png' })

    const res = await uploader.upload({
      file: fakeFile,
      bucketId: 'bucket-1',
      onProgress: p => percents.push(p),
    })

    expect(res.error).toBeNull()
    expect(res.data?.key).toBe('uploads/a.png')
    expect(percents).toEqual([50, 100])
    expect(steps).toEqual([
      '/onesRestfulApi/files/getKeyAndCredentials',
      '/onesRestfulApi/files/create',
      '/onesRestfulApi/files/update',
    ])

    const controller = new AbortController()
    controller.abort()
    const aborted = await uploader.upload({
      file: fakeFile,
      bucketId: 'bucket-1',
      signal: controller.signal,
    })
    expect(aborted.data).toBeNull()
    expect(aborted.error?.name).toBe('AbortError')
  })

  it('formats identity strings and detects MIME categories', () => {
    expect(hideEmail('abcdef@example.com')).toBe('abc***@example.com')
    expect(hidePhone('18612345405')).toBe('186****5405')
    expect(
      buildLoginIdentitySummary({
        email: 'abcdef@example.com',
        phone: '18612345405',
        github: { login: 'grasilife' },
      }),
    ).toBe('abc***@example.com / 186****5405 / GitHub(grasilife)')

    expect(getMimeType('report.pdf')).toBe('application/pdf')
    expect(getFileCategory('demo.mp4')).toBe('video')
    expect(getFileCategory('unknown.bin')).toBe('binary')
  })
})
