import { defineConfig } from 'tsdown'

const isWatch = process.argv.includes('--watch')

export default defineConfig({
  entry: {
    index: 'src/index.ts',
  },
  format: ['esm'],
  dts: false,
  fixedExtension: false,
  clean: !isWatch,
  sourcemap: true,
  treeshake: true,
  deps: {
    neverBundle: ['@vafast/api-client'],
  },
})
