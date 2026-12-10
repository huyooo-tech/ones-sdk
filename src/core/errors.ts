import type { ApiError } from '@vafast/api-client'
import type { ResolvedOnesError } from '../types/config'

export const TOKEN_EXPIRED_CODE = 40101
export const UNAUTHORIZED_CODE = 401
export const NEED_BIND_PHONE_CODE = 4030002
export const NEED_BIND_PHONE_MARKER = 'NEED_BIND_PHONE'
export const SERVICE_ACCESS_WAITLISTED_CODE = 40301
export const PHONE_BINDING_THROTTLE_MS = 3000

/**
 * Bootstrap probe routes: transient network failures stay silent and 401
 * clears stale local credentials without forcing an interactive login modal.
 */
export const BOOTSTRAP_SILENT_PATH_MARKERS = [
  '/apps/authPageInfo',
  '/users/profile',
  '/serviceAccess/config',
] as const

export function isBootstrapPath(path: string): boolean {
  return BOOTSTRAP_SILENT_PATH_MARKERS.some(marker => path.includes(marker))
}

export function isNeedBindPhoneError(error: { code?: unknown; message?: unknown } | null | undefined): boolean {
  if (!error) return false
  if (error.code === NEED_BIND_PHONE_CODE) return true
  return typeof error.message === 'string' && error.message.includes(NEED_BIND_PHONE_MARKER)
}

export function isServiceAccessWaitlistedError(error: { code?: unknown } | null | undefined): boolean {
  return error?.code === SERVICE_ACCESS_WAITLISTED_CODE
}

export function isTransientNetworkError(error: Pick<ApiError, 'type' | 'message'>): boolean {
  if (error.type === 'network' || error.type === 'timeout' || error.type === 'abort') {
    return true
  }
  const message = error.message || ''
  return /failed to fetch|networkerror|load failed|network request failed|请求超时|请求已取消|network error/i.test(message)
}

/** Convert technical fetch/HTTP error payloads into user-facing Chinese copy. */
export function resolveUserErrorMessage(error: Pick<ApiError, 'type' | 'message'>): string {
  if (isTransientNetworkError(error)) {
    if (error.type === 'timeout' || error.message.includes('超时')) {
      return '请求超时，请稍后重试'
    }
    if (error.type === 'abort' || error.message.includes('取消')) {
      return '请求已取消'
    }
    return '网络异常，请稍后重试'
  }
  const statusOnly = /^HTTP (\d+)$/.exec(error.message || '')
  if (statusOnly) {
    const status = Number(statusOnly[1])
    if (status === 0) return '网络异常，未收到服务器响应，请稍后重试'
    if (status === 502 || status === 503 || status === 504) return '服务暂时不可用，请稍后重试'
    return `请求失败（${status}）`
  }
  return error.message || '请求失败'
}

export function buildResolvedError(
  error: ApiError,
  method: string,
  path: string,
  status: number,
  silent: boolean,
): ResolvedOnesError {
  return {
    code: error.code,
    message: error.message,
    userMessage: resolveUserErrorMessage(error),
    type: error.type ?? 'unknown',
    method,
    path,
    status: status || undefined,
    silent,
    raw: error,
  }
}
