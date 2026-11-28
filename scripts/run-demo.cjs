const { spawnSync } = require('node:child_process');
const result = spawnSync(process.execPath, [
  require.resolve('@playwright/test/cli'), 'test',
  'tests/student/authentication.spec.js',
  'tests/nurse/medicine.spec.js',
  '--headed', '--workers=1',
], { stdio: 'inherit', env: { ...process.env, SLOW_MO: '650' } });
process.exit(result.status ?? 1);
