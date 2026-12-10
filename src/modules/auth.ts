import type { RequestConfig } from '@vafast/api-client'
import type { OnesApiClients } from '../core/apiClients'
import type { OnesEventEmitter } from '../core/events'
import type { AuthSessionSnapshot, ResolvedOnesConfig, TokenStorage } from '../types/config'

export type VerifyPurpose = 'signIn' | 'signUp' | 'bindEmail' | 'resetPassword' | 'deleteAccount'
export type SmsVerifyPurpose = 'signIn' | 'signUp' | 'bindPhone' | 'resetPassword' | 'deleteAccount'

export interface UnifiedSignInInput {
  identifier: string
  password?: string
  code?: string
  emailVerifyId?: string
  method?: 'password' | 'code'
}

export interface EmailSignUpInput {
  email: string
  password: string
  userToken: string
  emailVerifyId: string
  acceptedTerms: boolean
  inviteCode?: string
}

export interface PhoneSignUpInput {
  phone: string
  code: string
  password?: string
  acceptedTerms: boolean
  inviteCode?: string
}

export interface ResetPasswordInput {
  method?: 'email' | 'phone'
  email?: string
  phone?: string
  userToken?: string
  emailVerifyId?: string
  code?: string
  password: string
}

export interface ConsumeOAuthCallbackOptions {
  /** Override URL (defaults to `window.location.href` when in a browser). */
  url?: string
  /** Remove `loginCode` from `window.history` after successful exchange (defaults to `true`). */
  cleanUrl?: boolean
}

function normalizeSignInResult(data: unknown): AuthSessionSnapshot | null {
  if (!data || typeof data !== 'object' || !('jwtToken' in data) || typeof data.jwtToken !== 'string') {
    return null
  }
  const raw = data as Record<string, unknown>
  return {
    ...raw,
    jwtToken: data.jwtToken,
    refreshToken: typeof raw.refreshToken === 'string' ? raw.refreshToken : null,
    userId: typeof raw.userId === 'string' ? raw.userId : null,
    appId: typeof raw.appId === 'string' ? raw.appId : null,
    needBindIdentity: raw.needBindIdentity === true,
    needBindPhone: raw.needBindPhone === true,
  }
}

const AUTH_CLIENT_KEYS = new Set(['web', 'desktop', 'ios', 'android', 'mini_program'] as const)
type AuthClientKey = 'web' | 'desktop' | 'ios' | 'android' | 'mini_program'

function resolveAuthClientKey(value?: string): AuthClientKey {
  if (value && AUTH_CLIENT_KEYS.has(value as AuthClientKey)) {
    return value as AuthClientKey
  }
  return 'web'
}

/**
 * Framework-agnostic authentication, verification, and session module.
 */
export function createAuthModule(
  config: ResolvedOnesConfig,
  api: OnesApiClients,
  storage: TokenStorage,
  events: OnesEventEmitter,
) {
  let oauthCallbackPromise: Promise<AuthSessionSnapshot | null> | null = null

  function getAccessToken(): string | null {
    return storage.getAccessToken()
  }

  function getRefreshToken(): string | null {
    return storage.getRefreshToken()
  }

  function getSession() {
    return {
      jwtToken: storage.getAccessToken(),
      refreshToken: storage.getRefreshToken(),
    }
  }

  function isAuthenticated(): boolean {
    return Boolean(storage.getAccessToken())
  }

  function setTokens(tokens: { jwtToken: string; refreshToken?: string | null }): void {
    storage.setAccessToken(tokens.jwtToken)
    if (tokens.refreshToken !== undefined) {
      storage.setRefreshToken(tokens.refreshToken)
    }
    events.emit('sessionChange', {
      jwtToken: tokens.jwtToken,
      refreshToken: tokens.refreshToken ?? storage.getRefreshToken(),
    })
  }

  function clearSession(): void {
    storage.clear()
    events.emit('sessionChange', { jwtToken: null, refreshToken: null })
    events.emit('signOut')
  }

  function completeSignIn(result: AuthSessionSnapshot): AuthSessionSnapshot {
    setTokens({
      jwtToken: result.jwtToken,
      refreshToken: result.refreshToken ?? undefined,
    })
    events.emit('signIn', result)
    return result
  }

  async function signInUnified(input: UnifiedSignInInput, requestConfig?: RequestConfig) {
    const response = await api.auth.auth.signIn.unified.post(
      {
        identifier: input.identifier.trim(),
        password: input.password,
        code: input.code,
        emailVerifyId: input.emailVerifyId,
        method: input.method ?? 'password',
      },
      requestConfig,
    )

    if (!response.error) {
      const session = normalizeSignInResult(response.data)
      if (session) {
        completeSignIn(session)
      }
    }

    return response
  }

  async function signInByEmail(input: { email: string; password: string }, requestConfig?: RequestConfig) {
    const response = await api.auth.auth.signIn.post(
      {
        email: input.email.trim(),
        password: input.password,
      },
      requestConfig,
    )

    if (!response.error) {
      const session = normalizeSignInResult(response.data)
      if (session) {
        completeSignIn(session)
      }
    }

    return response
  }

  async function signUpByEmail(input: EmailSignUpInput, requestConfig?: RequestConfig) {
    const response = await api.auth.auth.signUp.post(
      {
        email: input.email.trim(),
        password: input.password,
        userToken: input.userToken,
        emailVerifyId: input.emailVerifyId,
        inviteCode: input.inviteCode,
        acceptedTerms: input.acceptedTerms,
      },
      requestConfig,
    )

    if (!response.error && response.data) {
      events.emit('signUp')
      const session = normalizeSignInResult(response.data)
      if (session) {
        completeSignIn(session)
      }
    }

    return response
  }

  async function signUpByPhone(input: PhoneSignUpInput, requestConfig?: RequestConfig) {
    const response = await api.auth.auth.signUp.phone.post(
      {
        phone: input.phone.trim(),
        code: input.code.trim(),
        password: input.password,
        inviteCode: input.inviteCode,
        acceptedTerms: input.acceptedTerms,
      },
      requestConfig,
    )

    if (!response.error && response.data) {
      events.emit('signUp')
      const session = normalizeSignInResult(response.data)
      if (session) {
        completeSignIn(session)
      }
    }

    return response
  }

  async function resetPassword(input: ResetPasswordInput, requestConfig?: RequestConfig) {
    const response = await api.auth.auth.resetPassword.post(
      {
        method: input.method ?? 'email',
        email: input.email?.trim(),
        phone: input.phone?.trim(),
        userToken: input.userToken,
        emailVerifyId: input.emailVerifyId,
        code: input.code?.trim(),
        password: input.password,
      },
      requestConfig,
    )

    if (!response.error) {
      events.emit('resetPassword')
    }

    return response
  }

  async function signOut(requestConfig?: RequestConfig): Promise<boolean> {
    if (!getAccessToken()) {
      clearSession()
      return true
    }
    const { error } = await api.auth.auth.signOut.post(requestConfig)
    clearSession()
    return !error
  }

  async function logoutAll(requestConfig?: RequestConfig) {
    const response = await api.auth.auth.logoutAll.post(requestConfig)
    clearSession()
    return response
  }

  async function getProfile(requestConfig?: RequestConfig) {
    return api.auth.users.profile.post(requestConfig)
  }

  async function getAuthPageInfo(
    clientKey: string = config.clientKey,
    requestConfig?: RequestConfig,
  ) {
    return api.auth.apps.authPageInfo.post(
      { clientKey: resolveAuthClientKey(clientKey) },
      requestConfig,
    )
  }

  async function sendEmailCode(
    input: { email: string; purpose?: VerifyPurpose },
    requestConfig?: RequestConfig,
  ) {
    return api.auth.verify.email.retry.post(
      {
        email: input.email.trim(),
        purpose: input.purpose,
      },
      requestConfig,
    )
  }

  async function verifyEmailCode(
    input: { userToken: string; email: string; emailVerifyId: string; purpose?: VerifyPurpose },
    requestConfig?: RequestConfig,
  ) {
    return api.auth.verify.email.post(
      {
        userToken: input.userToken,
        email: input.email.trim(),
        emailVerifyId: input.emailVerifyId,
        purpose: input.purpose,
      },
      requestConfig,
    )
  }

  async function sendSmsCode(
    input: { phone: string; purpose?: SmsVerifyPurpose },
    requestConfig?: RequestConfig,
  ) {
    return api.auth.verify.sms.send.post(
      {
        phone: input.phone.trim(),
        purpose: input.purpose,
      },
      requestConfig,
    )
  }

  async function verifySmsCode(
    input: { phone: string; code: string; purpose?: SmsVerifyPurpose },
    requestConfig?: RequestConfig,
  ) {
    return api.auth.verify.sms.verify.post(
      {
        phone: input.phone.trim(),
        code: input.code.trim(),
        purpose: input.purpose,
      },
      requestConfig,
    )
  }

  async function bindEmail(
    input: { email: string; userToken: string; emailVerifyId: string },
    requestConfig?: RequestConfig,
  ) {
    return api.auth.auth.bind.email.post(
      {
        email: input.email.trim(),
        userToken: input.userToken,
        emailVerifyId: input.emailVerifyId,
      },
      requestConfig,
    )
  }

  async function bindPhone(
    input: { phone: string; code: string },
    requestConfig?: RequestConfig,
  ) {
    return api.auth.auth.bind.phone.post(
      {
        phone: input.phone.trim(),
        code: input.code.trim(),
      },
      requestConfig,
    )
  }

  async function exchangeOAuthCode(code: string, requestConfig?: RequestConfig): Promise<AuthSessionSnapshot | null> {
    const { data, error } = await api.auth.auth.oauth.session.exchange.post({ code }, requestConfig)
    if (error) {
      return null
    }
    const session = normalizeSignInResult(data)
    if (!session) {
      return null
    }
    return completeSignIn(session)
  }

  /**
   * Consume the one-time `loginCode` query parameter on OAuth callback URLs
   * with per-SDK single-flight deduplication.
   */
  async function consumeOAuthCallback(options: ConsumeOAuthCallbackOptions = {}): Promise<AuthSessionSnapshot | null> {
    if (oauthCallbackPromise) {
      return oauthCallbackPromise
    }

    const rawUrl = options.url ?? (typeof window !== 'undefined' ? window.location.href : '')
    if (!rawUrl) {
      return null
    }

    const run = (async () => {
      try {
        const parsed = new URL(rawUrl)
        const loginCode = parsed.searchParams.get('loginCode')
        if (!loginCode) {
          return null
        }
        const session = await exchangeOAuthCode(loginCode)
        if (!session) {
          return null
        }
        if (options.cleanUrl !== false && typeof window !== 'undefined' && typeof window.history?.replaceState === 'function') {
          parsed.searchParams.delete('loginCode')
          window.history.replaceState({}, '', `${parsed.pathname}${parsed.search}${parsed.hash}`)
        }
        return session
      }
      catch {
        return null
      }
    })()

    oauthCallbackPromise = run
    const result = await run
    if (!result && oauthCallbackPromise === run) {
      oauthCallbackPromise = null
    }
    return result
  }

  /**
   * Restore an authenticated session from an OAuth callback code or stored token.
   */
  async function restoreSession(options?: ConsumeOAuthCallbackOptions): Promise<boolean> {
    if (await consumeOAuthCallback(options)) {
      return true
    }
    return isAuthenticated()
  }

  return {
    getAccessToken,
    getRefreshToken,
    getSession,
    isAuthenticated,
    setTokens,
    clearSession,
    completeSignIn,
    signInUnified,
    signInByEmail,
    signUpByEmail,
    signUpByPhone,
    resetPassword,
    signOut,
    logoutAll,
    getProfile,
    getAuthPageInfo,
    sendEmailCode,
    verifyEmailCode,
    sendSmsCode,
    verifySmsCode,
    bindEmail,
    bindPhone,
    exchangeOAuthCode,
    consumeOAuthCallback,
    restoreSession,
  }
}

export type OnesAuthModule = ReturnType<typeof createAuthModule>
