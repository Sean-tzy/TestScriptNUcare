const { test, expect } = require('@playwright/test');
const { login, database } = require('../../helpers/workflow');

test('Super Admin assigns and revokes permission on unused synthetic Faculty role', async ({page})=>{
  test.setTimeout(90000);
  const roleId=database("SELECT RoleID FROM roles WHERE RoleName='Faculty'").rows[0].RoleID;
  expect(database('SELECT UserRoleID FROM user_roles WHERE RoleID=?',[roleId]).rows).toHaveLength(0);
  const module=database("SELECT ModuleID FROM modules WHERE ModuleName='Records'").rows[0].ModuleID;
  const permission=database("SELECT PermissionID FROM permissions WHERE PermissionName='access'").rows[0].PermissionID;
  const original=database('SELECT * FROM role_permissions WHERE RoleID=? AND ModuleID=? AND PermissionID=?',[roleId,module,permission]).rows;
  database('DELETE FROM role_permissions WHERE RoleID=? AND ModuleID=? AND PermissionID=?',[roleId,module,permission]);
  page.on('dialog',dialog=>dialog.accept());
  try{
    await login(page,'superadmin');
    await page.goto('frontend/admin/rbac_management.php');
    const card=page.locator('.rbac-role-card').filter({has:page.getByRole('heading',{name:'Faculty',exact:true})});
    await card.getByRole('button',{name:'Manage Access',exact:true}).click();
    const checkbox=page.locator('input[name="permission"][value="'+module+'_'+permission+'"]');
    await checkbox.check();
    let pending=page.waitForResponse(r=>r.url().endsWith('/rbac_save_permissions.ajax.php'));
    await page.locator('#savePermissionsBtn').click();
    expect((await pending).status()).toBe(200);
    expect(database('SELECT RolePermissionID FROM role_permissions WHERE RoleID=? AND ModuleID=? AND PermissionID=?',[roleId,module,permission]).rows).toHaveLength(1);
    await page.reload();
    await card.getByRole('button',{name:'Manage Access',exact:true}).click();
    await expect(checkbox).toBeChecked();
    await checkbox.uncheck();
    pending=page.waitForResponse(r=>r.url().endsWith('/rbac_save_permissions.ajax.php'));
    await page.locator('#savePermissionsBtn').click();
    expect((await pending).status()).toBe(200);
    expect(database('SELECT RolePermissionID FROM role_permissions WHERE RoleID=? AND ModuleID=? AND PermissionID=?',[roleId,module,permission]).rows).toHaveLength(0);
  }finally{
    database('DELETE FROM role_permissions WHERE RoleID=? AND ModuleID=? AND PermissionID=?',[roleId,module,permission]);
    for(const row of original)database('INSERT INTO role_permissions (RoleID,ModuleID,PermissionID) VALUES (?,?,?)',[row.RoleID,row.ModuleID,row.PermissionID]);
  }
});
