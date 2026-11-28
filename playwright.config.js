const { defineConfig } = require('@playwright/test');
const fs = require('node:fs');
if (fs.existsSync('.env')) {
  for (const line of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([A-Z_]+)=(.*)$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2];
  }
}
if (process.env.NUCARE_ISOLATED === '1') {
  const fixtures = require('./test-data/private/fixtures.json');
  if (process.env.NUCARE_BASE_URL !== fixtures.baseURL) throw new Error('Isolated deployment URL does not match the fixture manifest');
}
module.exports = defineConfig({
  testDir: './tests',
  testMatch: /[\\/](admin|nurse|student|end-to-end|security|regression)[\\/].*\.spec\.js$/,
  fullyParallel: false,
  workers: process.env.NUCARE_ISOLATED === '1' ? 1 : 3,
  retries: 0,
  maxFailures: 0,
  timeout: 30000,
  reporter: [
    ['./scripts/progress-reporter.cjs'],
    ['list'],
    ['html', { open: 'never' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],
  use: {
    actionTimeout: 15000,
    baseURL: process.env.NUCARE_BASE_URL || 'http://localhost/NUcare_Health_system/',
    launchOptions: { slowMo: Number(process.env.SLOW_MO || 0) },
    trace: 'off',
    screenshot: process.env.NUCARE_ISOLATED === '1' ? 'only-on-failure' : 'off',
    video: process.env.NUCARE_ISOLATED === '1' ? 'retain-on-failure' : 'off',
  },
});
