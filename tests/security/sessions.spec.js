const { test, expect } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const { login } = require('../../helpers/workflow');

test('Session cookie protection, inactivity expiry, and rejected cross-site mutation', async ({page,context}) => {
  await login(page,'nurse');
  const cookies=await context.cookies();
  const session=cookies.find(c=>c.name==='PHPSESSID');
  expect(session).toBeTruthy();
  expect.soft(session.httpOnly).toBe(true);
  expect.soft(session.sameSite).toBe('Lax');
  const crossSite=await page.request.post('backend/ajax/medicine_ajax.php',{headers:{Origin:'https://unauthorized.example.invalid','Sec-Fetch-Site':'cross-site'},form:{action:'list'}});
  expect(crossSite.status()).toBe(403);
  expect(session.value).toMatch(/^[a-zA-Z0-9,-]+$/);
  const sessionFile=path.resolve('.qa-runtime/sessions','sess_'+session.value);
  const content=fs.readFileSync(sessionFile,'utf8');
  expect(content).toContain('security_last_activity|');
  fs.writeFileSync(sessionFile,content.replace(/security_last_activity\|i:\d+;/,'security_last_activity|i:'+Math.floor(Date.now()/1000-1900)+';'));
  const expired=await page.request.get('backend/ajax/get_records.ajax.php');
  expect(expired.status()).toBe(401);
  expect((await expired.json()).message).toContain('expired');
});
