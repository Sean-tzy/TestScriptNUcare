const { test, expect } = require('@playwright/test');

test('Nurse medicine — visible filters and form cancellation', async ({ page }) => {
  test.setTimeout(120000);
  test.skip(!process.env.NUCARE_NURSE_USERNAME || !process.env.NUCARE_NURSE_PASSWORD,
    'Set nurse credentials in .env');

  await test.step('START ? NURSE LOGIN', async () => {
    await page.goto('frontend/auth/login.php');
    await page.getByRole('textbox', { name: 'School ID' }).fill(process.env.NUCARE_NURSE_USERNAME);
    await page.getByRole('textbox', { name: 'Password' }).fill(process.env.NUCARE_NURSE_PASSWORD);
    await page.getByRole('textbox', { name: 'Password' }).press('Enter');
    await expect(page).toHaveURL(/frontend\/medical_staff\//);
    console.log('PASS ? Nurse logged in');
  });

  await test.step('OPEN ? MEDICINE INVENTORY', async () => {
    await page.getByRole('link', { name: 'Medicine', exact: true }).click();
    await expect(page.getByRole('button', { name: /Add Medicine/i })).toBeVisible();
    console.log('PASS ? Medicine inventory visible');
  });

  for (const month of ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEPT', 'OCT', 'NOV', 'DEC', 'All Stocks']) {
    await test.step('FILTER ? ' + month, async () => {
      const filter = page.getByRole('button', { name: month, exact: true });
      await filter.click();
      await expect(filter).toHaveClass(/\bactive\b/);
      console.log('PASS ?', month);
    });
  }

  await test.step('FORM ? REQUIRED NAME VALIDATION ? CANCEL', async () => {
    await page.getByRole('button', { name: /Add Medicine/i }).click();
    await expect(page.getByLabel('Medicine / Brand Name *', { exact: true })).toBeVisible();
    await page.locator('#btnTabNext').click();
    await expect(page.locator('#err_medicine_name')).toHaveText(/required/i);
    await page.getByRole('button', { name: 'Close medicine form', exact: true }).click();
    await expect(page.locator('#btnTabNext')).toBeHidden();
    console.log('PASS ? Empty form rejected and cancelled');
  });
});
