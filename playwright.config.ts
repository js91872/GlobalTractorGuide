import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://127.0.0.1:4176',
    launchOptions: { executablePath: process.env.GTG_CHROMIUM },
  },
  webServer: { command: 'npm run start -- -H 127.0.0.1 -p 4176', url: 'http://127.0.0.1:4176', reuseExistingServer: false },
});
