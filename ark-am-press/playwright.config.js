import { defineConfig } from '@playwright/test'

const local = 'http://127.0.0.1:5222/designs/ark-am-press/'

export default defineConfig({
  testDir: 'tests',
  timeout: 90000,
  workers: 1,
  use: {
    baseURL: process.env.TEST_SITE || local,
    channel: process.env.PW_CHANNEL || 'chrome',
    reducedMotion: 'reduce',
  },
  globalSetup: process.env.TEST_SITE ? undefined : './tests/start.js',
})
