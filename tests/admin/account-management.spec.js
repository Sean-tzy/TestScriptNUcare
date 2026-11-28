const { test, expect } = require('@playwright/test');
const { login, fixtures, database } = require('../../helpers/workflow');

test('Admin searches exact account, deactivates it, verifies login rejection, and reactivates it', async ({page}) => {
  test.setTimeout(90000);
  page.on('dialog',dialog=>dialog.accept());
  const account=fixtures.student2;
  try {
    await login(page,'admin');
    await page.goto('frontend/admin/user_management.php');
    await page.locator('#userSearchInput').fill(account.username);
    await page.locator('#userSearchInput').press('Enter');
    const row=page.locator('tr').filter({has:page.getByText(account.username,{exact:true})});
    await expect(row).toHaveCount(1);
    await row.getByRole('button',{name:'Deactivate',exact:true}).click();
    expect(Number(database('SELECT IsActive FROM users WHERE UserID=?',[account.userId]).rows[0].IsActive)).toBe(0);
    const response=await page.request.post('frontend/auth/login_ajax.php',{form:{username:account.username,password:account.password}});
    expect((await response.json()).status).toBe('error');
    await row.getByRole('button',{name:'Activate',exact:true}).click();
    expect(Number(database('SELECT IsActive FROM users WHERE UserID=?',[account.userId]).rows[0].IsActive)).toBe(1);
  } finally {
    database('UPDATE users SET IsActive=1 WHERE UserID=?',[account.userId]);
  }
});
