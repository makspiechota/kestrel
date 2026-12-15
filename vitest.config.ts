// Created by Dogma.ts from the application's Blueprint data. Yours to edit: generation never touches it again.
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['src/**/*.unit-test.ts', 'src/**/*.integration-test.ts', 'test/**/*.unit-test.ts', 'test/**/*.integration-test.ts', 'test/**/*.e2e.test.ts'],
    setupFiles: ['test/setup-test-runner.gen.ts'],
  },
});
