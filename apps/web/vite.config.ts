import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@core': path.resolve(__dirname, '../engine/src'),
      '@ui': path.resolve(__dirname, '../../packages/ui/src'),
      '@schema': path.resolve(__dirname, '../../packages/schema/src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
    css: true,
    coverage: {
      reporter: ['text', 'html', 'lcov'],
    },
  },
})
