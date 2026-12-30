import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4420/'
export default defineConfig({
  testDir: './e2e',
  workers: 1,
  use: {
    baseURL,
    channel: process.env.PW_CHANNEL ?? 'chrome',
    viewport: { width: 1440, height: 900 },
    screenshot: 'only-on-failure',
  },
  webServer: { command: 'npm run dev -- --port 4420 --strictPort', url: baseURL, reuseExistingServer: false },
})
