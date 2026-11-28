const { expect } = require('@playwright/test');
const { spawnSync } = require('node:child_process');
const fixtures = require('../test-data/private/fixtures.json');

function database(sql, params = []) {
  const result = spawnSync('php', ['scripts/qa-db.php'], {
    input: JSON.stringify({ sql, params }), encoding: 'utf8',
  });
  if (result.status !== 0) throw new Error(result.stderr || result.stdout);
  return JSON.parse(result.stdout);
}

async function login(page, role) {
  if (process.env.NUCARE_ISOLATED !== '1' || process.env.NUCARE_BASE_URL !== fixtures.baseURL) {
    throw new Error('Workflow tests require the verified synthetic deployment from fixtures.json');
  }
  const account = fixtures[role];
  await page.goto('frontend/auth/login.php');
  await page.locator('#username').fill(account.username);
  await page.locator('#password').fill(account.password);
  await page.locator('.login-button').click();
  await expect(page).toHaveURL(['admin','superadmin'].includes(role) ? /frontend\/admin\// : ['nurse','doctor'].includes(role) ? /frontend\/medical_staff\// : /frontend\/student\//, { timeout: 15000 });
  console.log('PASS: ' + role + ' login');
}

module.exports = { fixtures, database, login };
