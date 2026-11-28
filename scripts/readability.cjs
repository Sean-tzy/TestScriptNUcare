const fs = require('fs');
for (const [role, folder] of [['admin','admin'],['nurse','medical_staff'],['student','student']]) {
fs.writeFileSync(`tests/${role}/access.spec.js`, `const { test, expect } = require('@playwright/test');
const routes = require('../../helpers/routes.json').filter(route => route.includes('/${folder}/'));

for (const route of routes) {
  test('Anonymous access denied: ' + route, async ({ request }) => {
    const response = await request.get(route, { maxRedirects: 0 });
    expect([301, 302, 303, 307, 308, 401, 403]).toContain(response.status());
    if (response.status() < 400) {
      expect(response.headers().location).toMatch(/login|auth|index/);
    }
  });
}
`);
}
fs.writeFileSync('tests/security/api-access.spec.js', `const { test, expect } = require('@playwright/test');
const routes = require('../../helpers/apis.json');

for (const route of routes) {
  for (const method of ['get', 'post']) {
    test(method + ' anonymous denied: ' + route, async ({ request }) => {
      const response = await request[method](route, { maxRedirects: 0 });
      expect([401, 403]).toContain(response.status());
      expect(response.headers()['content-type']).toContain('application/json');
      const body = await response.json();
      expect(body.ok === false || body.success === false || body.status === 'error').toBeTruthy();
    });
  }
}
`);
for (const name of ['bootstrap.cjs','fix-discovery.cjs','organize.cjs','report.cjs']) {
 if (fs.existsSync('scripts/'+name)) fs.renameSync('scripts/'+name,'samples/legacy/'+name);
}
fs.appendFileSync('.gitignore', '\n/samples/legacy/\n');
fs.appendFileSync('README.md', '\n## Visible tests, one at a time\n\nRun `npm.cmd run test:demo` for a headed browser, one worker, and 650ms slow motion.\n\n- `tests/nurse/medicine.spec.js`: login, inventory, all month filters, required-name validation, cancel.\n- `tests/student/authentication.spec.js`: login, reload, logout, access rejection.\n- `tests/nurse/medicine-lifecycle.spec.js`: migrated record3 lifecycle; isolated deployment required, skipped by default.\n- `samples/legacy/`: original recordings and one-time setup scripts, excluded from discovery and Git.\n\nThe config now loads local `.env` credentials. Existing access checks remain separate from user workflows. Do not enable NUCARE_ISOLATED until the target deployment and database have been verified as synthetic.\n');
