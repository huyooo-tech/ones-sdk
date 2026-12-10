import { defineConfig } from 'tsdown'

const isWatch = process.argv.includes('--watch')

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    api: 'src/api.ts',
    'upload/index': 'src/upload/index.ts',
    'passkey/index': 'src/passkey/index.ts',
  },
  format: ['esm'],
  dts: false,
  fixedExtension: false,
  clean: !isWatch,
  sourcemap: true,
  treeshake: true,
  deps: {
    neverBundle: [
      '@huyooo/ai-api',
      '@huyooo/auth-api',
      '@huyooo/billing-api',
      '@huyooo/log-api',
      '@huyooo/ones-api',
      '@huyooo/webhook-api',
      '@vafast/api-client',
      '@simplewebauthn/browser',
      'cos-js-sdk-v5',
    ],
  },
})
