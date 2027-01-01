import { defineConfig, devices } from '@playwright/test';

// Plays the game against the production build. Run `npm run build` first.
export default defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env['CI'],
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'http://localhost:4000' },
  webServer: {
    command: 'npm run serve:ssr:TicTacToe',
    url: 'http://localhost:4000',
  },
  projects: [
    { name: 'chrome', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'safari', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
