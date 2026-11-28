const { test, expect } = require('@playwright/test');

test('Student login and logout — visible demonstration', async ({ page }) => {
  test.skip(!process.env.NUCARE_STUDENT_USERNAME || !process.env.NUCARE_STUDENT_PASSWORD,
    'Set student credentials in .env');

  await test.step('START ? STUDENT LOGIN', async () => {
    await page.goto('frontend/auth/login.php');
    await page.getByRole('textbox', { name: 'School ID' }).fill(process.env.NUCARE_STUDENT_USERNAME);
    await page.getByRole('textbox', { name: 'Password' }).fill(process.env.NUCARE_STUDENT_PASSWORD);
    await page.getByRole('textbox', { name: 'Password' }).press('Enter');
    await expect(page).toHaveURL(/frontend\/student\/dashboard\//);
    console.log('PASS ? Student dashboard reached');
  });

  await test.step('RELOAD ? SESSION PERSISTS', async () => {
    await page.reload();
    await expect(page).toHaveURL(/frontend\/student\/dashboard\//);
    console.log('PASS ? Student session survives reload');
  });

  await test.step('LOGOUT ? PROTECTED PAGE DENIED', async () => {
    await page.goto('frontend/auth/logout.php');
    await page.goto('frontend/student/dashboard/patient_dashboard.php');
    await expect(page.locator('#username')).toBeVisible();
    console.log('PASS ? Logged-out student cannot reopen dashboard');
  });
});
