const { test, expect } = require('@playwright/test');
const routes = require('../../helpers/routes.json').filter(route => route.includes('/medical_staff/'));

for (const route of routes) {
  test('Anonymous access denied: ' + route, async ({ request }) => {
    const response = await request.get(route, { maxRedirects: 0 });
    expect([301, 302, 303, 307, 308, 401, 403]).toContain(response.status());
    if (response.status() < 400) {
      expect(response.headers().location).toMatch(/login|auth|index/);
    }
  });
}
