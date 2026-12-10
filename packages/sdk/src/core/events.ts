import type { AuthSessionSnapshot, ResolvedOnesError } from '../types/config'

export interface OnesEventMap {
  signIn: AuthSessionSnapshot
  signUp: void
  signOut: void
  resetPassword: void
  sessionChange: { jwtToken: string | null; refreshToken: string | null }
  unauthorized: void
  needBindPhone: void
  waitlisted: void
  error: ResolvedOnesError
}

export type OnesEventName = keyof OnesEventMap
export type OnesEventHandler<K extends OnesEventName> = (payload: OnesEventMap[K]) => void | Promise<void>
export type Unsubscribe = () => void

/**
 * Lightweight, instance-scoped typed event bus so multiple SDK instances
 * never share global mutable listeners.
 */
export class OnesEventEmitter {
  private readonly listeners = new Map<OnesEventName, Set<OnesEventHandler<never>>>()

  on<K extends OnesEventName>(event: K, handler: OnesEventHandler<K>): Unsubscribe {
    let set = this.listeners.get(event)
    if (!set) {
      set = new Set()
      this.listeners.set(event, set)
    }
    set.add(handler as OnesEventHandler<never>)
    return () => this.off(event, handler)
  }

  once<K extends OnesEventName>(event: K, handler: OnesEventHandler<K>): Unsubscribe {
    const wrapped: OnesEventHandler<K> = (payload) => {
      this.off(event, wrapped)
      return handler(payload)
    }
    return this.on(event, wrapped)
  }

  off<K extends OnesEventName>(event: K, handler: OnesEventHandler<K>): void {
    this.listeners.get(event)?.delete(handler as OnesEventHandler<never>)
  }

  emit<K extends OnesEventName>(event: K, ...args: OnesEventMap[K] extends void ? [] : [payload: OnesEventMap[K]]): void {
    const set = this.listeners.get(event)
    if (!set || set.size === 0) return
    const payload = args[0] as OnesEventMap[K]
    for (const listener of [...set]) {
      void (listener as OnesEventHandler<K>)(payload)
    }
  }

  clear(): void {
    this.listeners.clear()
  }
}
