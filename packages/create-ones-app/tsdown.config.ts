import { defineConfig } from 'tsdown'

export default defineConfig([
  {
    entry: { index: 'src/index.ts' },
    format: ['esm'],
    dts: false,
    fixedExtension: false,
    clean: true,
    sourcemap: true,
  },
  {
    entry: { cli: 'src/cli.ts' },
    format: ['esm'],
    dts: false,
    fixedExtension: false,
    clean: false,
    sourcemap: false,
    banner: {
      js: '#!/usr/bin/env node',
    },
  },
])
