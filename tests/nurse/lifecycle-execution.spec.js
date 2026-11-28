const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, database } = require('../../helpers/workflow');

test('Lifecycle audit executes one new synthetic enrollment while preserving every existing account',async({page})=>{
  test.setTimeout(90000);
  const marker=('QA-LIFE-'+randomUUID()).toUpperCase();
  const before=database('SELECT UserID,IsActive FROM users ORDER BY UserID').rows;
  const people=database('SELECT SchoolID,FirstName,LastName,Email,PersonType FROM school_people WHERE SchoolID IS NOT NULL').rows;
  const quote=value=>'"'+String(value??'').replaceAll('"','""')+'"';
  const rows=people.map(p=>[p.SchoolID,p.FirstName,p.LastName,p.Email,p.PersonType,'Active']);
  rows.push([marker,'QA Lifecycle','Synthetic',marker.toLowerCase()+'@example.invalid','Student','Active']);
  const csv='SchoolID,FirstName,LastName,Email,PersonType,Status\n'+rows.map(row=>row.map(quote).join(',')).join('\n')+'\n';
  page.on('dialog',dialog=>dialog.accept());
  try{
    await login(page,'nurse');
    await page.goto('frontend/medical_staff/tools/simulate_lifecycle_audit.php');
    await page.locator('#csvFile').setInputFiles({name:'qa-full-term.csv',mimeType:'text/csv',buffer:Buffer.from(csv)});
    await page.locator('#executeBtn').click();
    await expect(page.getByRole('heading',{name:/Execution Complete/})).toBeVisible();
    const created=database('SELECT u.UserID,u.IsActive,se.EnrollmentStatus FROM school_people sp JOIN users u ON u.SchoolPersonID=sp.SchoolPersonID JOIN student_enrollments se ON se.SchoolPersonID=sp.SchoolPersonID WHERE sp.SchoolID=?',[marker]).rows;
    expect(created).toHaveLength(1);expect(Number(created[0].IsActive)).toBe(1);expect(created[0].EnrollmentStatus).toBe('Enrolled');
    for(const user of before)expect(database('SELECT IsActive FROM users WHERE UserID=?',[user.UserID]).rows[0].IsActive).toBe(user.IsActive);
  }finally{
    const created=database('SELECT sp.SchoolPersonID,u.UserID FROM school_people sp LEFT JOIN users u ON u.SchoolPersonID=sp.SchoolPersonID WHERE sp.SchoolID=?',[marker]).rows;
    for(const person of created){if(person.UserID){database('DELETE FROM audit_logs WHERE UserID=?',[person.UserID]);database('DELETE FROM user_roles WHERE UserID=?',[person.UserID]);database('DELETE FROM users WHERE UserID=?',[person.UserID]);}database('DELETE FROM student_enrollments WHERE SchoolPersonID=?',[person.SchoolPersonID]);database('DELETE FROM school_people WHERE SchoolPersonID=?',[person.SchoolPersonID]);}
    for(const user of before)database('UPDATE users SET IsActive=? WHERE UserID=?',[user.IsActive,user.UserID]);
  }
});
