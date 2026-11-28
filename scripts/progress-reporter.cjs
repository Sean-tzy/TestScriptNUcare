const fs = require('node:fs');
class ProgressReporter {
  onTestEnd(test, result) {
    fs.mkdirSync('reports', { recursive: true });
    fs.appendFileSync('reports/executions.jsonl', JSON.stringify({
      time: new Date().toISOString(), file: test.location.file,
      title: test.title, status: result.status, duration: result.duration,
      errors: result.errors.map(e => (e.message || '').replace(/token=[^\s"']+/g,'token=[REDACTED]')),
    }) + '\n');
    fs.appendFileSync('TEST-STATUS.md', `\n${new Date().toISOString()} | ${result.status} | ${test.title}`);
  }
}
module.exports = ProgressReporter;
