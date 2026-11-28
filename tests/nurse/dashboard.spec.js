const { test, expect } = require('@playwright/test');
const { login } = require('../../helpers/workflow');

test('nurse: dashboard loads after login, survives reload, and exposes usable controls', async ({ page }, testInfo) => {
  test.setTimeout(60000);
  const errors = [];
  const serverErrors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.url().startsWith(process.env.NUCARE_BASE_URL) && response.status() >= 500) serverErrors.push(response.status() + ' ' + new URL(response.url()).pathname);
  });
  await test.step('LOGIN AS NURSE', () => login(page, 'nurse'));
  await test.step('OPEN DASHBOARD AND VERIFY RESPONSE', async () => {
    const response = await page.goto('frontend/medical_staff/dashboard/medical_staff_dashboard.php');
    expect(response.status()).toBe(200);
    await expect(page).not.toHaveURL(/login.php/);
    await expect(page.locator('body')).not.toContainText(/Fatal error:|Warning:.*on line|Access Denied|Permission denied/i);
    const controls = await page.locator('input,select,textarea,button,a').evaluateAll(elements => elements.map(e => ({tag:e.tagName,id:e.id,name:e.getAttribute('name'),text:(e.innerText||e.getAttribute('placeholder')||'').trim().slice(0,100)})));
    await testInfo.attach('module-controls', {body:JSON.stringify(controls,null,2),contentType:'application/json'});
    expect(controls.length).toBeGreaterThan(0);
  });
  await test.step('RELOAD AND CHECK FOR RUNTIME FAILURES', async () => {
    await page.reload();
    await expect(page).not.toHaveURL(/login.php/);
    expect(serverErrors).toEqual([]);
    expect(errors).toEqual([]);
  });
});
