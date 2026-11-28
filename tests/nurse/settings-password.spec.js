const { test, expect } = require('@playwright/test');
const { randomBytes } = require('node:crypto');
const { login, fixtures, database } = require('../../helpers/workflow');

test('Nurse changes password, signs in again, and rejects incorrect current password', async ({page}) => {
  test.setTimeout(90000);
  const nextPassword='Qa!'+randomBytes(12).toString('hex');
  const original=database('SELECT PasswordHash FROM users WHERE UserID=?',[fixtures.nurse.userId]).rows[0].PasswordHash;
  try {
    await login(page,'nurse');
    await page.goto('frontend/medical_staff/settings/settings.php');
    await page.locator('#current_password').fill('incorrect-current');
    await page.locator('#new_password').fill(nextPassword);
    await page.locator('#confirm_password').fill(nextPassword);
    let pending=page.waitForResponse(r=>r.url().endsWith('/settings_change_password.ajax.php'));
    await page.locator('#changePasswordBtn').click();
    expect((await (await pending).json()).status).toBe('error');
    expect(database('SELECT PasswordHash FROM users WHERE UserID=?',[fixtures.nurse.userId]).rows[0].PasswordHash).toBe(original);
    await page.locator('#current_password').fill(fixtures.nurse.password);
    pending=page.waitForResponse(r=>r.url().endsWith('/settings_change_password.ajax.php'));
    await page.locator('#changePasswordBtn').click();
    const changeResult=await (await pending).json();
    expect(changeResult.status,changeResult.message).toBe('success');
    await page.goto('frontend/auth/logout.php');
    await page.goto('frontend/auth/login.php');
    await page.locator('#username').fill(fixtures.nurse.username);
    await page.locator('#password').fill(nextPassword);
    await page.locator('.login-button').click();
    await expect(page).toHaveURL(/frontend\/medical_staff\//);
  } finally {
    database('UPDATE users SET PasswordHash=? WHERE UserID=?',[original,fixtures.nurse.userId]);
  }
});
