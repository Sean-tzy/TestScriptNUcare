const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, database } = require('../../helpers/workflow');

test('Admin imports a valid synthetic CSV and sees persisted enrollment', async ({page}) => {
  const marker='QA-IMPORT-'+randomUUID();
  await login(page,'admin');
  await page.goto('frontend/admin/upload_students.php');
  await page.locator('#studentsFile').setInputFiles({name:'synthetic-students.csv',mimeType:'text/csv',buffer:Buffer.from('SchoolID,FullName,Program,Email,EnrollmentStatus\n'+marker+',QA Import Synthetic,BSIT,qa-import-'+marker+'@example.invalid,Enrolled\n')});
  await page.locator('#academicYear').fill('2026-2027');
  await page.locator('#semester').selectOption('1st Semester');
  const pending=page.waitForResponse(r=>r.url().endsWith('/import_students.php'));
  await page.locator('#uploadBtn').click();
  const result=await (await pending).json();
  expect(result.status,JSON.stringify(result)).toBe('success');
  expect(result.inserted).toBe(1);
  await expect(page.locator('#uploadResult')).toContainText('Import completed');
  expect(database('SELECT SchoolPersonID FROM school_people WHERE SchoolID=?',[marker]).rows).toHaveLength(1);
});
