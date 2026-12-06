import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    fsModuleCache: false,
    // Bound worker memory on development machines and Windows/OneDrive workspaces.
    maxWorkers: 1,
    pool: 'threads',
  },
});
