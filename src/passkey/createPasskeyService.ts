import { startAuthentication, startRegistration } from '@simplewebauthn/browser'
import type { OnesApiClients } from '../core/apiClients'
import type { OnesAuthModule } from '../modules/auth'
import type { AuthSessionSnapshot } from '../types/config'
import {
  buildDefaultPasskeyName,
  formatPasskeyError,
  getPasskeyEnvironmentIssue,
  isPasskeyEnvironmentReady,
} from './passkeySupport'

export interface PasskeyServiceTarget {
  api: Pick<OnesApiClients, 'auth'>
  auth?: Pick<OnesAuthModule, 'completeSignIn'>
}

/**
 * Framework-agnostic WebAuthn Passkey registration, authentication, and management service.
 */
export function createPasskeyService(target: PasskeyServiceTarget) {
  function isSupported(): boolean {
    return isPasskeyEnvironmentReady()
  }

  async function loginWithPasskey(email?: string): Promise<AuthSessionSnapshot | null> {
    const issue = getPasskeyEnvironmentIssue()
    if (issue) {
      throw new Error(issue)
    }

    const { data: authOptions, error: optionsError } = await target.api.auth.passkey.auth.options.post({
      email: email?.trim() || undefined,
    })
    if (optionsError || !authOptions) {
      return null
    }

    const credential = await startAuthentication({
      optionsJSON: authOptions,
    })

    const { data: result, error: verifyError } = await target.api.auth.passkey.auth.verify.post({
      response: credential,
    })
    if (verifyError || !result) {
      return null
    }

    const session = result as AuthSessionSnapshot
    if (session.jwtToken && target.auth) {
      target.auth.completeSignIn(session)
    }
    return session
  }

  async function registerPasskey(name?: string): Promise<boolean> {
    const issue = getPasskeyEnvironmentIssue()
    if (issue) {
      throw new Error(issue)
    }

    const { data: options, error: optionsError } = await target.api.auth.passkey.register.options.post()
    if (optionsError || !options) {
      return false
    }

    const credential = await startRegistration({
      optionsJSON: options,
    })

    const { error: verifyError } = await target.api.auth.passkey.register.verify.post({
      response: credential,
      name: name?.trim() || buildDefaultPasskeyName(),
    })
    return !verifyError
  }

  async function listPasskeys() {
    return target.api.auth.passkey.list.post()
  }

  async function deletePasskey(credentialId: string) {
    return target.api.auth.passkey.delete.post({ credentialId })
  }

  async function renamePasskey(credentialId: string, name: string) {
    return target.api.auth.passkey.rename.post({
      credentialId,
      name: name.trim(),
    })
  }

  return {
    isSupported,
    getEnvironmentIssue: getPasskeyEnvironmentIssue,
    formatError: formatPasskeyError,
    loginWithPasskey,
    registerPasskey,
    listPasskeys,
    deletePasskey,
    renamePasskey,
  }
}

export type OnesPasskeyService = ReturnType<typeof createPasskeyService>
