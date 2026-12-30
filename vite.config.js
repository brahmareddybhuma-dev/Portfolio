import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: '/',
  server: {
    watch: {
      ignored: ['**/.vs/**'],
    },
  },
  test: {
    environment: 'jsdom',
    coverage: {
      include: ['src/App.jsx'],
      reporter: ['text', 'html'],
      thresholds: {
        statements: 95,
        branches: 90,
        functions: 95,
        lines: 95,
      },
    },
  },
});
