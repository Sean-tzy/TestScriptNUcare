const fs=require('fs');
const groups={admin:{dashboard:'dashboard/admin_dashboard.php','user-management':'user_management.php',reports:'reports.php',permissions:'rbac_management.php','audit-logs':'audit_logs.php','student-import':'import_students.php','student-upload':'upload_students.php'},nurse:{dashboard:'dashboard/medical_staff_dashboard.php',records:'records/records.php',reports:'reports/reports.php',schedule:'schedule/schedule.php',settings:'settings/settings.php',profile:'settings/my_profile.php'},student:{dashboard:'dashboard/patient_dashboard.php',profile:'dashboard/profile.php',schedule:'dashboard/my_schedule.php',history:'dashboard/my_records.php'}};
for(const [role,modules] of Object.entries(groups))for(const [name,route] of Object.entries(modules)){
const source=`const { test, expect } = require('@playwright/test');
const { login } = require('../../helpers/workflow');

test('${role}: ${name} loads after login, survives reload, and exposes usable controls', async ({ page }, testInfo) => {
  test.setTimeout(60000);
  const errors = [];
  const serverErrors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.url().startsWith(process.env.NUCARE_BASE_URL) && response.status() >= 500) serverErrors.push(response.status() + ' ' + new URL(response.url()).pathname);
  });
  await test.step('LOGIN AS ${role.toUpperCase()}', () => login(page, '${role}'));
  await test.step('OPEN ${name.toUpperCase()} AND VERIFY RESPONSE', async () => {
    const response = await page.goto('frontend/${role==='nurse'?'medical_staff':role}/${route}');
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
`;
fs.writeFileSync('tests/'+role+'/'+name+'.spec.js',source);
}
