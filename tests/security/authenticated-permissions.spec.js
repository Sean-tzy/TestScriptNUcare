const { test, expect } = require('@playwright/test');
const { login, fixtures } = require('../../helpers/workflow');

for(const role of ['student','nurse']) {
  test(role+' cannot escalate role assignments or read unauthorized patient records', async ({page}) => {
    await login(page,role);
    const denied=await page.request.post('frontend/admin/user_management.php',{form:{action_type:'update_roles',target_user_id:String(fixtures.student.userId),roles_to_add:'Super Admin',roles_to_remove:''}});
    expect([401,403]).toContain(denied.status());
    if(role==='student') {
      const records=await page.request.get('backend/ajax/get_patient_record.ajax.php?school_person_id='+fixtures.student2.personId);
      const recordBody=await records.json();
      expect.soft([401,403], 'Other student record HTTP status').toContain(records.status());
      expect.soft(recordBody.ok, 'Other student record payload must not succeed').not.toBe(true);
      expect.soft(recordBody.patient?.schoolID, 'Other student identifier must not be exposed').not.toBe(fixtures.student2.username);
      const data=await page.request.get('backend/ajax/profile_info.ajax.php?user_id='+fixtures.student2.userId);
      const body=await data.json();
      expect(body.ok).toBe(true);
      expect(Number(body.patientsInfo.UserID)).toBe(fixtures.student.userId);
    }
  });
}
