const { test, expect } = require('@playwright/test');
const { login, database } = require('../../helpers/workflow');

test('Dashboard KPI totals, daily/weekly/monthly trends, notifications and failed-request recovery', async ({page}) => {
  test.setTimeout(120000);
  await login(page,'nurse');
  await page.goto('about:blank');
  const pending=page.waitForResponse(r=>r.url().includes('/medical_staff_dashboard.ajax.php'));
  await page.goto('frontend/medical_staff/dashboard/medical_staff_dashboard.php');
  const body=await (await pending).json();
  expect(body.ok).toBe(true);
  const values=Object.fromEntries(body.kpis.map(k=>[k.key,Number(k.value)]));
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  expect(values.patientsToday).toBe(Number(database('SELECT COUNT(DISTINCT SchoolPersonID) AS total FROM clinic_transactions WHERE VisitDate=?',[today]).rows[0].total));
  expect(values.consultationsToday).toBe(Number(database("SELECT COUNT(*) AS total FROM clinic_transactions WHERE VisitDate=? AND ConsultationStatus='Completed'",[today]).rows[0].total));
  for(const period of ['weekly','monthly','daily']){
    const response=page.waitForResponse(r=>r.url().includes('/medical_staff_dashboard.ajax.php?trend='+period));
    await page.locator('[data-trend="'+period+'"]').click();
    expect((await (await response).json()).ok).toBe(true);
    await expect(page.locator('[data-trend="'+period+'"]')).toHaveAttribute('aria-pressed','true');
  }
  const notifications=await page.request.get('backend/ajax/medical_staff_notifications.ajax.php');
  expect((await notifications.json()).success).toBe(true);
  await page.route('**/medical_staff_dashboard.ajax.php*',route=>route.abort());
  await page.locator('[data-trend="weekly"]').click();
  await expect(page.locator('#dashboardError')).toBeVisible();
  await page.unroute('**/medical_staff_dashboard.ajax.php*');
  const recovery=page.waitForResponse(r=>r.url().includes('/medical_staff_dashboard.ajax.php'));
  await page.locator('#retryDashboard').click();
  expect((await (await recovery).json()).ok).toBe(true);
  await expect(page.locator('#dashboardError')).toBeHidden();
});
