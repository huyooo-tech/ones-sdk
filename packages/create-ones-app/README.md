# @huyooo/create-ones-app

Unified ONES Platform project scaffolding CLI supporting 4 official templates with modular `@huyooo/ones-sdk` integration and zero-config `ones.json` deployment.

## Usage

```bash
npx @huyooo/create-ones-app my-app --template tanstack-start --modules auth,docs,feedback
```

### Templates
- `tanstack-start`: SSR Full-Stack SaaS (`:3000`)
- `vite-react-spa`: Pure React 19 Console / Tool SPA (`:80`)
- `vafast-api`: Standard vafast Backend + Mongo/Redis + HMAC Cron Webhook (`:9002`)
- `fullstack-monorepo`: Unified `apps/web` + `apps/console` + `apps/server`
