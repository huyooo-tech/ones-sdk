# ONES SDK Monorepo

Framework-agnostic TypeScript SDK and per-service typed API contract packages for the ONES platform (`huyooo-tech/ones-sdk`).

## Packages

| Package | Version | Purpose |
|---|---|---|
| [`@huyooo/ones-sdk`](./packages/sdk) | `0.2.0` | Unified runtime: `TokenStorage`, single-flight `40101` refresh, events, `auth`, `billing`, `messages`, `feedback`, `./upload`, `./passkey`, `./api`, `createOnesClients`. |
| [`@huyooo/auth-api`](./packages/auth-api) | `0.1.0` | Typed vafast API contract for `auth-server`. |
| [`@huyooo/billing-api`](./packages/billing-api) | `0.1.0` | Typed vafast API contract for `billing-server`. |
| [`@huyooo/ones-api`](./packages/ones-api) | `1.0.0` | Typed vafast API contract for `ones-server`. |
| [`@huyooo/ai-api`](./packages/ai-api) | `0.1.0` | Typed vafast API contract for `ai-server`. |
| [`@huyooo/log-api`](./packages/log-api) | `0.1.0` | Typed vafast API contract for `log-server`. |
| [`@huyooo/webhook-api`](./packages/webhook-api) | `0.1.0` | Typed vafast API contract for `webhook-server`. |

Because each backend microservice deploys independently, each `*-api` contract package maintains its own SemVer lifecycle and can be synced/published without bumping unrelated services.

## Quick Start

```bash
pnpm add @huyooo/ones-sdk
```

```ts
import { createOnesSDK } from '@huyooo/ones-sdk'

export const ones = createOnesSDK({
  appId: 'your-app-id',
  baseUrl: 'https://api.huyooo.com',
  hooks: {
    onUnauthorized: () => {
      // Open your login modal or redirect
    },
    onNeedBindPhone: () => {
      // Prompt phone verification when required
    },
    onError: (err) => {
      console.warn(err.userMessage)
    },
  },
})

const { data: profile } = await ones.auth.getProfile()
```

### Lightweight Client Usage (`@huyooo/ones-api` replacement)

```ts
import { createOnesCoreClients } from '@huyooo/ones-sdk'

const clients = createOnesCoreClients({
  appId: 'your-app-id',
  getToken: () => localStorage.getItem('jwtToken'),
})
```

### Optional Subpaths

- `@huyooo/ones-sdk/api` — raw factories from all 6 `*-api` packages
- `@huyooo/ones-sdk/upload` — browser direct-to-COS upload (install optional peer `cos-js-sdk-v5`)
- `@huyooo/ones-sdk/passkey` — WebAuthn passkeys (install optional peer `@simplewebauthn/browser`)

## Local Development

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm test
```

Sync schemas from local or production services:

```bash
pnpm sync:local:auth     # or pnpm sync:local:all
pnpm sync:prod:billing   # or pnpm sync:prod:all
```

## Independent Package Releases (OIDC Trusted Publishing)

Each package should bind Trusted Publisher on npmjs.com (`huyooo-tech` / `ones-sdk` / `release.yml`, plus `sync-spec.yml` if using auto-sync publish).

Trigger a release by pushing the package tag:

```bash
# Release @huyooo/billing-api
cd packages/billing-api && npm version patch && cd ../..
git add packages/billing-api/package.json
git commit -m "chore(billing-api): release v0.1.1"
git tag @huyooo/billing-api@0.1.1
git push origin main --follow-tags

# Release @huyooo/ones-sdk
cd packages/sdk && npm version patch && cd ../..
git add packages/sdk/package.json
git commit -m "chore(sdk): release v0.2.1"
git tag @huyooo/ones-sdk@0.2.1
git push origin main --follow-tags
```

## Auto-Sync from CNB Backend Deployments

At the end of a backend service's `.cnb.yml` deploy stage (e.g. `billing-server`), trigger `sync-spec.yml`:

```yaml
- name: Notify ones-sdk to sync billing-api
  script: |
    curl -sSf -X POST \
      -H "Accept: application/vnd.github+json" \
      -H "Authorization: Bearer ${GITHUB_DISPATCH_TOKEN}" \
      https://api.github.com/repos/huyooo-tech/ones-sdk/dispatches \
      -d '{"event_type":"sync-api","client_payload":{"service":"billing","auto_publish":true}}'
```
