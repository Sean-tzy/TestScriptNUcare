const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const runId = 'full-visible-' + stamp;
fs.mkdirSync('reports/batches', {recursive:true});
fs.appendFileSync('TEST-STATUS.md', '\n\nSTART '+runId+' — headed, one worker, slowMo 600ms, independent failures continue.\n');
const run = spawnSync(process.execPath, [require.resolve('@playwright/test/cli'), 'test', '--headed', '--workers=1', ...process.argv.slice(2)], {
  stdio:'inherit', env:{...process.env, SLOW_MO:process.env.SLOW_MO||'600', QA_RUN_LABEL:runId}
});
if(fs.existsSync('test-results/results.json')){
  fs.copyFileSync('test-results/results.json', 'reports/batches/'+runId+'.json');
  const report=JSON.parse(fs.readFileSync('test-results/results.json','utf8'));
  const stats=report.stats;
  const cases=[];
  function visit(suites){for(const suite of suites||[]){for(const spec of suite.specs||[])for(const test of spec.tests||[])cases.push({file:spec.file,title:spec.title,status:test.results.at(-1)?.status||'unknown'});visit(suite.suites);}}
  visit(report.suites);
  const rows=['# Latest full visible suite','', 'Run: '+runId,'','Actual runner statistics: '+JSON.stringify(stats),'','| Role / folder | Passed | Failed | Skipped |','|---|---:|---:|---:|'];
  for(const role of ['admin','nurse','student','end-to-end','security','regression']){const c=cases.filter(x=>x.file.replaceAll('\\','/').includes(role+'/'));rows.push('| '+role+' | '+c.filter(x=>x.status==='passed').length+' | '+c.filter(x=>['failed','timedOut','interrupted'].includes(x.status)).length+' | '+c.filter(x=>x.status==='skipped').length+' |');}
  rows.push('','## Cases','',...cases.map(c=>'- **'+c.status+'** '+c.file+' — '+c.title),'','Failures include confirmed application defects; see BUG-REPORT.md. Passing page-load tests are not full CRUD coverage. Inbox receipt is unverified until Gmail access or user confirmation. Full parallel race-condition testing is limited by the single-threaded PHP development server.');
  fs.writeFileSync('TEST-RESULTS.md',rows.join('\n')+'\n');
  fs.appendFileSync('TEST-STATUS.md','\nEND '+runId+' '+JSON.stringify(stats)+'\n');
}
process.exit(run.status ?? 1);
