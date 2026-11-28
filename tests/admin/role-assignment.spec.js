const { test, expect } = require('@playwright/test');
const { login, fixtures, database } = require('../../helpers/workflow');

test('Admin assigns exactly one clinical role and synchronizes medical-professional identity',async({page})=>{
  test.setTimeout(60000);
  const account=fixtures.student2;
  const original=database('SELECT RoleID FROM user_roles WHERE UserID=?',[account.userId]).rows;
  const preexisting=database('SELECT MedProfID FROM medical_professionals WHERE UserID=?',[account.userId]).rows;
  expect(preexisting).toHaveLength(0);
  try{
    await login(page,'admin');
    await page.goto('frontend/admin/user_management.php');
    await page.locator('#userSearchInput').fill(account.username);
    await page.locator('#userSearchInput').press('Enter');
    await expect(page).toHaveURL(/search=/);
    const row=page.locator('tr').filter({has:page.getByText(account.username,{exact:true})});
    await expect(row).toBeVisible();
    await row.getByRole('button',{name:'Edit Roles',exact:true}).click();
    await page.locator('#role_add_Nurse').check();
    await page.locator('#rolesModal').getByRole('button',{name:'Save Changes',exact:true}).click();
    await expect(page.locator('#successAlert')).toContainText('Role updated');
    expect(database('SELECT r.RoleName FROM user_roles ur JOIN roles r ON r.RoleID=ur.RoleID WHERE ur.UserID=?',[account.userId]).rows).toEqual([{RoleName:'Nurse'}]);
    expect(database('SELECT Profession FROM medical_professionals WHERE UserID=?',[account.userId]).rows).toEqual([{Profession:'Nurse'}]);
    const illegal=await page.request.post('frontend/admin/user_management.php',{form:{action_type:'update_roles',target_user_id:String(account.userId),'roles_to_add[]':'Super Admin','roles_to_remove[]':'Nurse'}});
    expect(await illegal.text()).toContain('Cannot assign');
    expect(database('SELECT r.RoleName FROM user_roles ur JOIN roles r ON r.RoleID=ur.RoleID WHERE ur.UserID=?',[account.userId]).rows).toEqual([{RoleName:'Nurse'}]);
  }finally{
    database('DELETE FROM medical_professionals WHERE UserID=?',[account.userId]);
    database('DELETE FROM user_roles WHERE UserID=?',[account.userId]);
    for(const role of original)database('INSERT INTO user_roles (UserID,RoleID) VALUES (?,?)',[account.userId,role.RoleID]);
  }
});
