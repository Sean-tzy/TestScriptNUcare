const { test, expect } = require('@playwright/test');
const { fixtures, database } = require('../../helpers/workflow');
const { randomUUID } = require('node:crypto');

test('Create account through registration form and verify database role', async ({ page }) => {
  const suffix=randomUUID();
  const account={username:'QA-'+suffix,email:'qa-'+suffix+'@example.invalid',password:fixtures.registration.password};
  account.personId=database("INSERT INTO school_people (SchoolID,FirstName,LastName,Email,PersonType,Sex) VALUES (?,'QA Registration','Synthetic',?,'Student','Male')",[account.username,account.email]).id;
  try {
  await test.step('OPEN REGISTRATION AND FILL SYNTHETIC IDENTITY', async () => {
    await page.goto('frontend/auth/register.php');
    await page.locator('#first_name').fill('QA Registration');
    await page.locator('#last_name').fill('Synthetic');
    await page.locator('#sex').selectOption('Male');
    await page.locator('#school_id').fill(account.username);
    await page.locator('#email').fill(account.email);
    await page.locator('#password').fill(account.password);
  });
  await test.step('SUBMIT AND VERIFY PERSISTED STUDENT ROLE', async () => {
    const responsePromise = page.waitForResponse(r => r.url().endsWith('/register_ajax.php'));
    await page.getByRole('button', { name: /CREATE ACCOUNT/i }).click();
    const response = await responsePromise;
    expect(response.ok()).toBeTruthy();
    expect((await response.json()).status).toBe('success');
    await expect(page).toHaveURL(/login.php/);
    const rows = database('SELECT r.RoleName FROM users u JOIN user_roles ur ON ur.UserID=u.UserID JOIN roles r ON r.RoleID=ur.RoleID WHERE u.SchoolPersonID=?', [account.personId]).rows;
    expect(rows.map(row => row.RoleName)).toEqual(['Student']);
  });
  } finally {
    const users=database('SELECT UserID FROM users WHERE SchoolPersonID=?',[account.personId]).rows;
    for(const user of users){database('DELETE FROM audit_logs WHERE UserID=?',[user.UserID]);database('DELETE FROM user_roles WHERE UserID=?',[user.UserID]);database('DELETE FROM users WHERE UserID=?',[user.UserID]);}
    database('DELETE FROM school_people WHERE SchoolPersonID=?',[account.personId]);
  }
});

test('Registration backend rejects invalid inputs without creating a user', async ({ request }) => {
  const before = database('SELECT COUNT(*) AS total FROM users').rows[0].total;
  for (const form of [{}, {first_name:'QA',last_name:'Synthetic',sex:'Male',school_id:'nonexistent',email:'not-an-email',password:'123'}, {first_name:'QA',last_name:'Synthetic',sex:'Male',school_id:'nonexistent',email:'qa@example.invalid',password:'123456',confirm_password:'different'}]) {
    const response = await request.post('frontend/auth/register_ajax.php', {form});
    expect((await response.json()).status).toBe('error');
  }
  expect(database('SELECT COUNT(*) AS total FROM users').rows[0].total).toBe(before);
});
