const { test, expect } = require('@playwright/test');
const { login } = require('../../helpers/workflow');
test('Admin is denied Super Admin-only permission management', async ({ page }) => {
  await login(page, 'admin');
  const response = await page.goto('frontend/admin/rbac_management.php');
  expect(response.status()).toBe(403);
});
