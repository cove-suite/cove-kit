import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  external: [/^react($|\/)/, /^react-dom($|\/)/, /^@radix-ui\//, /^@cove-suite\//, 'sonner'],
  banner: { js: '"use client"' },
})
