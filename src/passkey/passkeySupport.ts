import { browserSupportsWebAuthn } from '@simplewebauthn/browser'

/** Whether the current browser environment supports WebAuthn Passkeys. */
export function isPasskeyEnvironmentReady(): boolean {
  return getPasskeyEnvironmentIssue() === null
}

/** Return a human-readable reason if Passkey is unsupported, or `null` when ready. */
export function getPasskeyEnvironmentIssue(): string | null {
  if (typeof window === 'undefined') {
    return '非浏览器环境，无法使用 Passkey'
  }
  if (!window.isSecureContext) {
    return 'Passkey 需要在安全环境下使用（HTTPS，或 localhost）'
  }
  if (!browserSupportsWebAuthn()) {
    return '当前浏览器不支持 Passkey，请使用 Chrome / Safari / Edge'
  }
  return null
}

/** Translate WebAuthn / network errors into user-facing Chinese messages. */
export function formatPasskeyError(error: unknown): string {
  if (!(error instanceof Error)) {
    return 'Passkey 操作失败'
  }
  if (error.name === 'NotAllowedError') {
    return '已取消操作'
  }
  if (error.message.includes('WebAuthn is not supported')) {
    return getPasskeyEnvironmentIssue() || '当前环境不支持 Passkey'
  }
  if (error.name === 'NotSupportedError') {
    return '当前设备无可用认证器'
  }
  if (/failed to fetch|networkerror|load failed|network request failed/i.test(error.message)) {
    return '网络异常，Passkey 验证失败，请稍后重试'
  }
  return error.message || 'Passkey 操作失败'
}

function detectBrowserName(): string {
  if (typeof navigator === 'undefined') {
    return 'Browser'
  }
  const ua = navigator.userAgent
  if (ua.includes('Chrome')) return 'Chrome'
  if (ua.includes('Safari')) return 'Safari'
  if (ua.includes('Firefox')) return 'Firefox'
  if (ua.includes('Edge')) return 'Edge'
  return 'Browser'
}

/** Build a default label for newly registered Passkey credentials. */
export function buildDefaultPasskeyName(): string {
  return `${detectBrowserName()} - ${new Date().toLocaleDateString()}`
}
