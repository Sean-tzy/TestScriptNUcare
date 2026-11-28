const { test, expect } = require('@playwright/test');
const { fixtures, database } = require('../../helpers/workflow');
const { randomBytes } = require('node:crypto');

test('Forgot password submits a real reset email for the synthetic account', async ({ page }) => {
  test.setTimeout(90000);
  await page.goto('frontend/auth/forgot_password.php');
  await page.locator('#email').fill('invalid-email');
  await expect(page.locator('#emailError')).toContainText('valid email');
  await page.locator('#email').fill(fixtures.registration.email);
  const pending = page.waitForResponse(r => r.url().endsWith('/forgot_password.ajax.php'), { timeout: 70000 });
  await page.locator('#submitBtn').click();
  const response = await pending;
  const body = await response.json();
  expect(body.status, body.message).toBe('success');
  await expect(page.locator('#toastContainer')).toContainText('Reset link sent');
  const rows = database('SELECT LENGTH(ResetToken) AS length FROM users WHERE SchoolPersonID=?', [fixtures.registration.personId]).rows;
  expect(Number(rows[0].length)).toBe(64);
  const clock = database('QA_RESET_TOKEN_CLOCK', [fixtures.registration.personId]).rows[0];
  expect(clock.secondsRemaining).toBeGreaterThan(0);
  expect(clock.secondsRemaining).toBeLessThanOrEqual(1200);
  console.log('PASS: SMTP send accepted; inbox receipt still requires independent confirmation');
});

test('Reset password UI changes credentials; old password and token reuse rejected', async ({ page, request }) => {
  // Separate token fixture tests reset mechanics independently of SMTP/inbox access.
  const token = randomBytes(32).toString('hex');
  const account = fixtures.student2;
  const nextPassword = 'Qa!' + randomBytes(12).toString('hex');
  const original = database('SELECT PasswordHash FROM users WHERE UserID=?', [account.userId]).rows[0].PasswordHash;
  database('UPDATE users SET ResetToken=?,TokenExpiry=DATE_ADD(NOW(),INTERVAL 20 MINUTE) WHERE UserID=?', [token, account.userId]);
  try {
    await page.goto('frontend/auth/reset_password.php?token=' + token);
    await page.locator('#new_password').fill(nextPassword);
    await page.locator('#confirm_password').fill(nextPassword);
    const pending = page.waitForResponse(r => r.url().endsWith('/reset_password.ajax.php'));
    await page.locator('#resetBtn').click();
    expect((await (await pending).json()).status).toBe('success');
    const oldLogin = await request.post('frontend/auth/login_ajax.php', {form:{username:account.username,password:account.password}});
    expect((await oldLogin.json()).status).toBe('error');
    await page.goto('frontend/auth/login.php');
    await page.locator('#username').fill(account.username);
    await page.locator('#password').fill(nextPassword);
    await page.locator('.login-button').click();
    await expect(page).toHaveURL(/frontend\/student\/dashboard\//);
    const reuse = await request.post('backend/ajax/reset_password.ajax.php', {form:{token,new_password:nextPassword,confirm_password:nextPassword}});
    expect((await reuse.json()).status).toBe('error');
    const row = database('SELECT ResetToken,TokenExpiry FROM users WHERE UserID=?',[account.userId]).rows[0];
    expect(row.ResetToken).toBeNull();
  } finally {
    database('UPDATE users SET PasswordHash=?,ResetToken=NULL,TokenExpiry=NULL WHERE UserID=?', [original,account.userId]);
  }
});

test('Unknown email and invalid reset token rejected', async ({ request }) => {
  const unknown = await request.post('backend/ajax/forgot_password.ajax.php', {form:{email:'no-account@example.invalid'}});
  expect((await unknown.json()).status).toBe('error');
  const invalid = await request.post('backend/ajax/reset_password.ajax.php', {form:{token:'invalid',new_password:'Qa!invalid123',confirm_password:'Qa!invalid123'}});
  expect((await invalid.json()).status).toBe('error');
});
