import { createOnesApiClients, type OnesApiClients } from './core/apiClients'
import {
  OnesEventEmitter,
  type OnesEventHandler,
  type OnesEventName,
  type Unsubscribe,
} from './core/events'
import { createOnesMiddlewares, type OnesMiddlewareBundle } from './core/middlewares'
import { resolveDefaultTokenStorage } from './core/storage'
import { createAuthModule, type OnesAuthModule } from './modules/auth'
import { createBillingModule, type OnesBillingModule } from './modules/billing'
import { createFeedbackModule, type OnesFeedbackModule } from './modules/feedback'
import { createMessagesModule, type OnesMessagesModule } from './modules/messages'
import {
  resolveOnesConfig,
  type CreateOnesSDKOptions,
  type ResolvedOnesConfig,
  type TokenStorage,
} from './types/config'

export interface OnesSDK {
  readonly config: ResolvedOnesConfig
  readonly storage: TokenStorage
  readonly middlewares: OnesMiddlewareBundle
  readonly api: OnesApiClients
  readonly auth: OnesAuthModule
  readonly billing: OnesBillingModule
  readonly feedback: OnesFeedbackModule
  readonly messages: OnesMessagesModule
  on<K extends OnesEventName>(event: K, handler: OnesEventHandler<K>): Unsubscribe
  once<K extends OnesEventName>(event: K, handler: OnesEventHandler<K>): Unsubscribe
  off<K extends OnesEventName>(event: K, handler: OnesEventHandler<K>): void
  destroy(): void
}

/**
 * Create an isolated, framework-agnostic ONES SDK instance.
 *
 * Works identically in browsers, desktop webviews/Electron, and Node.js.
 */
export function createOnesSDK(options: CreateOnesSDKOptions): OnesSDK {
  const config = resolveOnesConfig(options)
  const storage = options.storage ?? resolveDefaultTokenStorage()
  const events = new OnesEventEmitter()

  if (options.hooks?.onUnauthorized) {
    events.on('unauthorized', options.hooks.onUnauthorized)
  }
  if (options.hooks?.onNeedBindPhone) {
    events.on('needBindPhone', options.hooks.onNeedBindPhone)
  }
  if (options.hooks?.onWaitlisted) {
    events.on('waitlisted', options.hooks.onWaitlisted)
  }
  if (options.hooks?.onError) {
    events.on('error', options.hooks.onError)
  }
  if (options.hooks?.onSignIn) {
    events.on('signIn', options.hooks.onSignIn)
  }
  if (options.hooks?.onSignOut) {
    events.on('signOut', options.hooks.onSignOut)
  }

  const middlewares = createOnesMiddlewares(config, storage, events)
  const api = createOnesApiClients(config, middlewares)
  const auth = createAuthModule(config, api, storage, events)
  const billing = createBillingModule(api)
  const feedback = createFeedbackModule(api)
  const messages = createMessagesModule(api)

  return {
    config,
    storage,
    middlewares,
    api,
    auth,
    billing,
    feedback,
    messages,
    on: (event, handler) => events.on(event, handler),
    once: (event, handler) => events.once(event, handler),
    off: (event, handler) => events.off(event, handler),
    destroy: () => events.clear(),
  }
}
