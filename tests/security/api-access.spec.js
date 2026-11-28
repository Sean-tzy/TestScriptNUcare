const { test, expect } = require('@playwright/test');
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
