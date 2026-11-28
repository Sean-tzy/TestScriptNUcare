const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, fixtures, database } = require('../../helpers/workflow');

test('Nurse searches records, opens all history tabs, creates/edits/deletes family history', async ({page}) => {
  test.setTimeout(120000);
  const marker='QA family '+randomUUID();
  try {
    await login(page,'nurse');
    await page.goto('frontend/medical_staff/records/records.php');
    await page.locator('#recordSearchInput').fill(fixtures.student.username);
    const row=page.locator('#recordsTbody tr').filter({has:page.getByText(fixtures.student.username,{exact:true})});
    await expect(row).toHaveCount(1);
    await row.getByRole('button',{name:/View record for/}).click();
    await expect(page.locator('#infoSchoolID')).toHaveText(fixtures.student.username);
    for(const tab of ['tabHistory','tabMedicalProfile','tabEmergency','tabCerts','tabFamilyHistory']) {
      await page.locator('[data-tab="'+tab+'"]').click();
      await expect(page.locator('[data-tab="'+tab+'"]')).toHaveAttribute('aria-selected','true');
    }
    const condition=page.locator('#recordsFamilyRows [name="condition_name"]');
    if(await condition.count()===0) await page.locator('#addRecordsFamilyRow').click();
    await expect(condition).toHaveCount(1);
    await condition.fill(marker);
    await page.locator('#recordsFamilyRows [name="family_relationship"]').fill('Father');
    let pending=page.waitForResponse(r=>r.url().endsWith('/records_patient_info_save.ajax.php'));
    await page.locator('#saveFamilyHistoryBtn').click();
    expect((await (await pending).json()).ok).toBe(true);
    expect(database('SELECT FamilyHistoryID FROM patient_family_history WHERE UserID=? AND condition_name=?',[fixtures.student.userId,marker]).rows).toHaveLength(1);
    await condition.fill(marker+' edited');
    pending=page.waitForResponse(r=>r.url().endsWith('/records_patient_info_save.ajax.php'));
    await page.locator('#saveFamilyHistoryBtn').click();
    expect((await (await pending).json()).ok).toBe(true);
    expect(database('SELECT FamilyHistoryID FROM patient_family_history WHERE UserID=? AND condition_name=?',[fixtures.student.userId,marker+' edited']).rows).toHaveLength(1);
    await page.locator('#recordsFamilyRows .records-family-remove').click();
    pending=page.waitForResponse(r=>r.url().endsWith('/records_patient_info_save.ajax.php'));
    await page.locator('#saveFamilyHistoryBtn').click();
    expect((await (await pending).json()).ok).toBe(true);
    expect(database('SELECT FamilyHistoryID FROM patient_family_history WHERE UserID=? AND condition_name LIKE ?',[fixtures.student.userId,marker+'%']).rows).toHaveLength(0);
    await page.locator('#modalCloseBtn').click();
    await page.locator('#recordSearchInput').fill('NO-MATCH-'+marker);
    await expect(page.locator('#recordsTbody')).toContainText(/No .*records|No .*patients/i);
  } finally {
    database('DELETE FROM patient_family_history WHERE UserID=? AND condition_name LIKE ?',[fixtures.student.userId,marker+'%']);
  }
});
