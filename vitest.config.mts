import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    setupFiles: ['./vitest.setup.ts'],
    // Pure logic is unit tested; screens are covered by the Playwright suite in e2e/.
    coverage: {
      include: ['src/lib/**', 'src/features/**/*.ts', 'src/state/**/reducer.ts'],
      reporter: ['text', 'html'],
    },
  },
});
