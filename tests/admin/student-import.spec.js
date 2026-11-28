const { test, expect } = require('@playwright/test');
const { login, database } = require('../../helpers/workflow');
test('Student import rejects GET and missing upload without changing records', async ({ page }) => {
  await login(page, 'admin');
  const before = database('SELECT COUNT(*) AS total FROM school_people').rows[0].total;
  expect((await page.request.get('frontend/admin/import_students.php')).status()).toBe(405);
  const response = await page.request.post('frontend/admin/import_students.php', {form:{academic_year:'2026-2027',semester:'First'}});
  expect((await response.json()).status).toBe('error');
  expect(database('SELECT COUNT(*) AS total FROM school_people').rows[0].total).toBe(before);
});
