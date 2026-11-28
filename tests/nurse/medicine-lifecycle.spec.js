import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { database } from '../../helpers/workflow';



function isoDate(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map(value => String(value).padStart(2, '0')).join('-');
}

test('NU Care Medicine lifecycle', async ({ page }) => {
  test.skip(process.env.NUCARE_ISOLATED !== '1', 'Requires verified isolated synthetic deployment');
  test.setTimeout(600000);
  const id = randomUUID();
  const original = `PW AUTO ${id}`;
  const edited = `PW EDITED ${id}`;
  const button = name => page.getByRole('button', { name, exact: true });
  const field = name => page.getByLabel(name, { exact: true });
  const row = name => page.locator('tr').filter({ has: page.locator('.med-name').and(page.getByText(name, { exact: true })) });
  const add = page.getByRole('button', { name: /Add Medicine/i });
  const next = page.locator('#btnTabNext');
  const all = button('All Stocks');
  const name = field('Medicine / Brand Name *');
  const category = field('Category *');
  const unit = field('Unit Type *');
  const qty = field('Quantity Received *');
  const expiry = field('Expiration Date *');
  const today = new Date();
  const offset = days => isoDate(new Date(today.getFullYear(), today.getMonth(), today.getDate() + days));
  const future = offset(365);
  const step = async (label, action) => test.step(label, async () => {
    console.log('START →', label);
    await action();
    console.log('PASS →', label);
  });

  async function loadInventory(navigate) {
    const [response] = await Promise.all([
      page.waitForResponse(res => res.url().endsWith('/medicine_ajax.php') && res.request().postData()?.includes('list')),
      navigate()
    ]);
    expect(response.ok()).toBe(true);
    expect((await response.json()).success).toBeTruthy();
  }

  async function findMedicine(value) {
    if (!(await all.evaluate(el => el.classList.contains('active')))) await all.click();
    await expect(all).toHaveClass(/\bactive\b/);
    await page.locator('#searchInput').fill(value);
    return row(value);
  }

  async function remove(value) {
    const target = await findMedicine(value);
    await expect(target).toHaveCount(1);
    await target.getByTitle('Delete', { exact: true }).click();
    await button('Yes').click();
    await expect(target).toHaveCount(0);
  }

  async function fillMaster(value) {
    await name.fill(value);
    await category.selectOption({ label: 'Analgesic / Pain Reliever' });
    await unit.selectOption({ label: 'Pack' });
  }

  await step('LOGIN', async () => {
    await page.goto('frontend/auth/login.php');
    await field('School ID').fill(process.env.NUCARE_NURSE_USERNAME);
    const password = page.getByRole('textbox', { name: 'Password' });
    await password.fill(process.env.NUCARE_NURSE_PASSWORD);
    await password.press('Enter');
    await expect(page).not.toHaveURL(/login\.php/i);
  });
  await step('OPEN MEDICINE', async () => {
    await page.getByRole('link', { name: 'Medicine', exact: true }).click();
    await expect(add).toBeVisible();
  });
  const moduleUrl = page.url();
  await step('MONTH FILTERS', async () => {
    for (const label of 'JAN FEB MAR APR MAY JUN JUL AUG SEPT OCT NOV DEC'.split(' ').concat('All Stocks')) {
      const filter = button(label);
      await expect(filter).toBeVisible();
      await filter.click();
      await expect(filter).toHaveClass(/\bactive\b/);
      console.log('PASS →', label);
    }
  });

  let cleanupNeeded = false;
  try {
    await step('ADD MEDICINE', async () => {
      await add.click();
      await fillMaster(original);
      await field('Generic Name').fill('Paracetamol');
      await field('Dosage / Strength').fill('500mg');
      await next.click();
      await field('Batch / Lot Code').fill('PW-AUTO-' + id);
      await qty.fill('100');
      await expiry.fill(future);
      await field('Supplier / Source').fill('PLAYWRIGHT TEST');
      cleanupNeeded = true;
      await page.getByRole('button', { name: /Save Medicine/ }).click();
      await expect(await findMedicine(original)).toBeVisible();
    });
    await step('EDIT MEDICINE', async () => {
      await row(original).getByTitle('Edit').click();
      await name.fill(edited);
      await next.click();
      await expect(qty).toHaveValue('100');
      await qty.fill('150');
      await page.getByRole('button', { name: /Update Medicine/ }).click();
      await expect(await findMedicine(edited)).toBeVisible();
      await loadInventory(() => page.reload());
      await expect((await findMedicine(edited)).locator('td').nth(1)).toHaveText('150');
    });
    await step('PRINT', async () => {
      const saved = database('SELECT MedicineID FROM medicines WHERE MedicineName=?', [edited]).rows;
      expect(saved).toHaveLength(1);
      const pdf = await page.request.get('backend/print-output/individual_medicine_output.php?id=' + saved[0].MedicineID);
      expect(pdf.status()).toBe(200);
      expect(pdf.headers()['content-type']).toContain('application/pdf');
      expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
      const [popup] = await Promise.all([page.waitForEvent('popup'), row(edited).getByTitle('Print').click()]);
      try {
        // Chromium PDF navigation can retain about:blank. Verify the real PDF response above.
        expect(popup.isClosed()).toBe(false);
      } finally {
        await popup.close();
      }
    });
    await step('VALIDATION', async () => {
      await add.click();
      for (const [control, error] of [[name, 'medicine_name'], [category, 'category'], [unit, 'unit']]) {
        await fillMaster(original);
        if (control === name) await control.fill('');
        else await control.selectOption('');
        await next.click();
        await expect(page.locator('#err_' + error)).toHaveText(/required/i);
        await expect(next).toBeVisible();
        console.log('PASS → Missing', error, 'REJECTED');
      }
      await fillMaster(original);
      await next.click();
      await expiry.fill(future);
      async function probe(control, value, label) {
        await control.fill(value);
        const result = await control.evaluate(el => ({ valid: el.checkValidity(), message: el.validationMessage }));
        console.log('INFO →', label, result.valid ? 'ACCEPTED by browser' : 'REJECTED by browser', result.message);
      }
      for (const value of ['', '0', '-1', '99999999999999999999']) await probe(qty, value, 'Quantity ' + (value || '(empty)'));
      await qty.fill('100');
      let leapYear = today.getFullYear();
      while (new Date(leapYear, 1, 29).getMonth() !== 1 || new Date(leapYear, 1, 29) <= today) leapYear++;
      for (const value of ['', offset(-1), offset(0), offset(1), future, isoDate(new Date(today.getFullYear(), 11, 31)), isoDate(new Date(leapYear, 1, 29))]) {
        await probe(expiry, value, 'Expiration ' + (value || '(empty)'));
      }
      const endpoint = '**/medicine_ajax.php';
      let attemptedSave = false;
      await page.route(endpoint, async route => {
        attemptedSave = true;
        await route.abort();
      });
      try {
        for (const [quantity, date, error] of [['', future, 'quantity'], ['-1', future, 'quantity'], ['100', '', 'expiration_date']]) {
          await qty.fill(quantity);
          await expiry.fill(date);
          await page.getByRole('button', { name: /Save Medicine/ }).click();
          const nativeInvalid = await qty.evaluate(el => !el.checkValidity());
          if (!nativeInvalid) await expect(page.locator('#err_' + error)).toHaveText(/valid quantity|required/i);
          await expect(qty).toBeVisible();
          expect(attemptedSave).toBe(false);
          console.log('PASS → Save REJECTED', error, quantity, date);
        }
      } finally {
        await page.unroute(endpoint);
      }
      await button('Close medicine form').click();
      await expect(next).toBeHidden();
    });
    await step('DELETE', async () => {
      await remove(edited);
      await loadInventory(() => page.reload());
      await findMedicine(edited);
      await expect(row(edited)).toHaveCount(0);
      cleanupNeeded = false;
    });
  } finally {
    if (cleanupNeeded) {
      console.log('Cleanup candidates:', original, edited);
      await loadInventory(() => page.goto(moduleUrl));
      for (const value of [original, edited]) {
        const target = await findMedicine(value);
        if (await target.count() === 1) await remove(value);
      }
    }
  }

});
