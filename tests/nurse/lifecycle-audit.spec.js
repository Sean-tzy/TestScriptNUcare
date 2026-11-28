const { test, expect } = require('@playwright/test');
const { login, database, fixtures } = require('../../helpers/workflow');

test('Term lifecycle audit previews a synthetic CSV without changing accounts',async({page})=>{
  const before=database('SELECT UserID,IsActive FROM users ORDER BY UserID').rows;
  await login(page,'nurse');
  await page.goto('frontend/medical_staff/tools/simulate_lifecycle_audit.php');
  const csv='SchoolID,FirstName,LastName,Email,PersonType,Status\n'+fixtures.student.username+',QA Student,Synthetic,'+fixtures.student.email+',Student,Active\n';
  await page.locator('#csvFile').setInputFiles({name:'qa-term.csv',mimeType:'text/csv',buffer:Buffer.from(csv)});
  await page.locator('#simulateBtn').click();
  await expect(page.locator('#previewSection')).toBeVisible();
  expect(database('SELECT UserID,IsActive FROM users ORDER BY UserID').rows).toEqual(before);
});
