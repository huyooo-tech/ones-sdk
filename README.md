# @huyooo/ones-sdk

Framework-agnostic TypeScript SDK for ONES platform services (`auth`, `ones`, `billing`, `log`, `ai`, `webhook`). Works in **Browser**, **React / TanStack / Vue / Svelte**, **Electron / Tauri**, and **Node.js**.

## Installation

```bash
pnpm add @huyooo/ones-sdk
```

## Quick Start

```ts
import { createOnesSDK } from '@huyooo/ones-sdk'

export const ones = createOnesSDK({
  appId: 'your-app-id',
  baseUrl: 'https://api.huyooo.com', // Optional; defaults to relative /*RestfulApi prefixes
  hooks: {
    onUnauthorized: () => {
      // Open your app login UI or redirect
    },
    onNeedBindPhone: () => {
      // Prompt phone verification when required by app policy
    },
    onError: (err) => {
      console.warn(err.userMessage)
    },
  },
})

// Unified sign-in (stores tokens automatically + emits `signIn`)
await ones.auth.signInUnified({
  identifier: 'user@example.com',
  password: 'secret',
  method: 'password',
})

// Typed backend API calls
const { data: profile } = await ones.auth.getProfile()
const { subscription, trial } = await ones.billing.getSubscriptionSummary()
const { data: messages } = await ones.messages.listOwn({ current: 1, pageSize: 10 })
```

## Subpath Exports

Keep your Node.js / SSR bundle free of browser-only dependencies (`cos-js-sdk-v5`, `@simplewebauthn/browser`):

- `@huyooo/ones-sdk` — `createOnesSDK`, `createOnesApiClients`, storages, events, auth/billing/messages/feedback modules, pure billing/identity/MIME helpers.
- `@huyooo/ones-sdk/api` — raw generated `@vafast/api-client` factories (`createAuthClient`, `createOnesClient`, `createBillingClient`, `createLogClient`, `createAiClient`, `createWebhookClient`).
- `@huyooo/ones-sdk/upload` — `createBrowserUploadService` & `createBrowserCosTransport` (browser direct-to-COS upload).
- `@huyooo/ones-sdk/passkey` — `createPasskeyService` & WebAuthn helpers (`loginWithPasskey`, `registerPasskey`, `listPasskeys`).

```ts
import { createBrowserUploadService } from '@huyooo/ones-sdk/upload'
import { createPasskeyService } from '@huyooo/ones-sdk/passkey'

const uploader = createBrowserUploadService(ones.api)
const passkey = createPasskeyService(ones)
```

## Node.js / Custom Storage Usage

```ts
import { createMemoryTokenStorage, createOnesSDK } from '@huyooo/ones-sdk'

const sdk = createOnesSDK({
  appId: 'your-app-id',
  baseUrl: 'https://api.huyooo.com',
  clientKey: 'desktop',
  storage: createMemoryTokenStorage({
    accessToken: process.env.ONES_JWT,
  }),
})
```

## Automated npm Publishing (OIDC Trusted Publishing — Zero 2FA & Zero `NPM_TOKEN`)

This repository ships [`.github/workflows/release.yml`](.github/workflows/release.yml) configured with `id-token: write`.

1. Push this repo to GitHub (`https://github.com/huyooo-tech/ones-sdk`).
2. For the very first release (so the `@huyooo/ones-sdk` package record exists on npmjs.com), run `pnpm build && npm publish --access public` once manually, or create/configure Trusted Publishing on `npmjs.com`:
   - Open package **Settings → Trusted Publisher → GitHub Actions**
   - Organization/Owner: `huyooo-tech` (or your GitHub owner)
   - Repository: `ones-sdk`
   - Workflow filename: `release.yml`
3. Every future release is automatic without `NPM_TOKEN` or 2FA:
   ```bash
   npm version patch
   git push origin main --follow-tags
   ```
