/** Mask the local part of an email address for UI display. */
export function hideEmail(email: string, prefixLength = 3): string {
  const atIndex = email.indexOf('@')
  if (atIndex > 1) {
    const safePrefix = Math.min(prefixLength, atIndex)
    return `${email.slice(0, safePrefix)}***${email.slice(atIndex)}`
  }
  return email
}

/** Mask the middle digits of a phone number for UI display. */
export function hidePhone(phone: string): string {
  const normalized = phone.trim()
  if (normalized.length < 7) {
    return normalized
  }
  return `${normalized.slice(0, 3)}****${normalized.slice(-4)}`
}

const USER_STATUS_LABELS: Record<string, string> = {
  normal: '正常',
  pending: '待完善',
  forbidden: '已禁用',
  deleted: '已注销',
}

/** Convert a user status code into a human-readable Chinese label. */
export function formatUserStatusLabel(status?: string | null): string {
  if (!status) {
    return '-'
  }
  return USER_STATUS_LABELS[status] ?? status
}

export interface LoginIdentityProfile {
  email?: string
  phone?: string
  wechat?: { nickname?: string } | null
  github?: { login?: string } | null
  google?: { email?: string } | null
  microsoft?: { email?: string } | null
}

/** Build a masked summary of all bound login identities for a user profile. */
export function buildLoginIdentitySummary(profile: LoginIdentityProfile): string {
  const parts: string[] = []
  if (profile.email?.trim()) {
    parts.push(hideEmail(profile.email.trim()))
  }
  if (profile.phone?.trim()) {
    parts.push(hidePhone(profile.phone.trim()))
  }
  if (profile.wechat) {
    const nickname = profile.wechat.nickname?.trim()
    parts.push(nickname ? `微信(${nickname})` : '微信')
  }
  if (profile.github?.login?.trim()) {
    parts.push(`GitHub(${profile.github.login.trim()})`)
  }
  if (profile.google?.email?.trim()) {
    parts.push(hideEmail(profile.google.email.trim()))
  }
  if (profile.microsoft?.email?.trim()) {
    parts.push(hideEmail(profile.microsoft.email.trim()))
  }
  return parts.length > 0 ? parts.join(' / ') : '-'
}
