const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, fixtures, database } = require('../../helpers/workflow');

test('Student profile saves and reloads without deleting existing family history', async ({ page }) => {
  const marker = 'QA family ' + randomUUID();
  const original = database('SELECT address FROM patients_info WHERE UserID=?',[fixtures.student.userId]).rows[0].address;
  const familyId = database('INSERT INTO patient_family_history (UserID,condition_name,relationship,notes) VALUES (?,?,?,?)',[fixtures.student.userId,marker,'Father','Synthetic test']).id;
  try {
    await login(page,'student');
    await page.goto('frontend/student/dashboard/profile.php');
    await expect(page.locator('#contact_no')).toHaveValue('09000000000');
    await page.locator('#address').fill('QA updated address ' + marker);
    const pending = page.waitForResponse(r=>r.url().endsWith('/profile_info.ajax.php') && r.request().method()==='POST');
    await page.locator('#saveProfileBtn').click();
    expect((await (await pending).json()).ok).toBeTruthy();
    await page.reload();
    await expect(page.locator('#address')).toHaveValue('QA updated address ' + marker);
    expect(database('SELECT FamilyHistoryID FROM patient_family_history WHERE FamilyHistoryID=?',[familyId]).rows,
      'Saving contact/profile details must preserve family history recorded by clinic staff').toHaveLength(1);
  } finally {
    database('DELETE FROM patient_family_history WHERE FamilyHistoryID=?',[familyId]);
    database('UPDATE patients_info SET address=? WHERE UserID=?',[original,fixtures.student.userId]);
  }
});
