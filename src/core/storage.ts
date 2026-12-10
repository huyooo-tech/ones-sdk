import type { TokenStorage } from '../types/config'

export interface BrowserTokenStorageOptions {
  /** Storage key for the JWT access token. Defaults to `'jwtToken'`. */
  accessTokenKey?: string
  /** Storage key for the refresh token. Defaults to `'refreshToken'`. */
  refreshTokenKey?: string
}

/**
 * Browser `localStorage`-backed token storage with SSR / privacy-mode safety.
 */
export function createBrowserTokenStorage(
  options: BrowserTokenStorageOptions = {},
): TokenStorage {
  const accessTokenKey = options.accessTokenKey ?? 'jwtToken'
  const refreshTokenKey = options.refreshTokenKey ?? 'refreshToken'

  const getStorage = (): Storage | null => {
    try {
      if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
        return globalThis.localStorage
      }
    }
    catch {
      return null
    }
    return null
  }

  return {
    getAccessToken() {
      try {
        return getStorage()?.getItem(accessTokenKey) ?? null
      }
      catch {
        return null
      }
    },
    setAccessToken(token) {
      try {
        const storage = getStorage()
        if (!storage) return
        if (token) {
          storage.setItem(accessTokenKey, token)
        }
        else {
          storage.removeItem(accessTokenKey)
        }
      }
      catch {
        // Ignore quota/security storage errors
      }
    },
    getRefreshToken() {
      try {
        return getStorage()?.getItem(refreshTokenKey) ?? null
      }
      catch {
        return null
      }
    },
    setRefreshToken(token) {
      try {
        const storage = getStorage()
        if (!storage) return
        if (token) {
          storage.setItem(refreshTokenKey, token)
        }
        else {
          storage.removeItem(refreshTokenKey)
        }
      }
      catch {
        // Ignore quota/security storage errors
      }
    },
    clear() {
      try {
        const storage = getStorage()
        if (!storage) return
        storage.removeItem(accessTokenKey)
        storage.removeItem(refreshTokenKey)
      }
      catch {
        // Ignore storage errors
      }
    },
  }
}

/**
 * In-memory token storage suitable for Node.js, SSR, CLI tools, and tests.
 */
export function createMemoryTokenStorage(initial?: {
  accessToken?: string | null
  refreshToken?: string | null
}): TokenStorage {
  let accessToken = initial?.accessToken ?? null
  let refreshToken = initial?.refreshToken ?? null

  return {
    getAccessToken() {
      return accessToken
    },
    setAccessToken(token) {
      accessToken = token ?? null
    },
    getRefreshToken() {
      return refreshToken
    },
    setRefreshToken(token) {
      refreshToken = token ?? null
    },
    clear() {
      accessToken = null
      refreshToken = null
    },
  }
}

/** Pick browser storage when available, falling back cleanly to memory storage. */
export function resolveDefaultTokenStorage(): TokenStorage {
  try {
    if (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined') {
      return createBrowserTokenStorage()
    }
  }
  catch {
    // Fall through to memory storage
  }
  return createMemoryTokenStorage()
}
