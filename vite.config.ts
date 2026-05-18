import type { UserConfig } from 'vite'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default () => {
  return defineConfig({
    plugins: [
      dts({
        bundleTypes: true,
      }),
    ],
    build: {
      lib: {
        entry: 'src/index.ts',
        name: 'Template',
        // fileName: 'index',
        fileName: (format) => {
          switch (format) {
            case 'iife':
              return 'index.global.js'
            case 'cjs':
              return 'index.cjs'
            case 'es':
              return 'index.mjs'
            default:
              return 'index.js'
          }
        },
        formats: ['iife', 'cjs', 'es'],
      },
    },
  }) satisfies UserConfig
}
