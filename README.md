# NU Care QA

Run npm.cmd run test:all on Windows PowerShell. Existing dependencies suffice. HTML: npm.cmd run test:report. Headed: npm.cmd run test:headed. Debug: npm.cmd run test:debug. Set SLOW_MO=600 in the environment for demonstration.

Set NUCARE_BASE_URL and NUCARE_SOURCE in the process environment; .env.example is documentation, not automatically loaded. Credentials are reserved for future isolated role fixtures. The current suite only executes safe boundaries and existing synthetic PHP regressions. No full-system certification is claimed.

Legacy root-level samples are preserved but excluded because they contain deployment-specific credentials and mutation workflows. Do not commit their credentials. Screenshots/traces/video are disabled until synthetic isolation prevents medical-data exposure. See TEST-STATUS.md for remaining work.

## Visible tests, one at a time

Run `npm.cmd run test:demo` for a headed browser, one worker, and 650ms slow motion.

- `tests/nurse/medicine.spec.js`: login, inventory, all month filters, required-name validation, cancel.
- `tests/student/authentication.spec.js`: login, reload, logout, access rejection.
- `tests/nurse/medicine-lifecycle.spec.js`: migrated record3 lifecycle; isolated deployment required, skipped by default.
- `samples/legacy/`: original recordings and one-time setup scripts, excluded from discovery and Git.

The config now loads local `.env` credentials. Existing access checks remain separate from user workflows. Do not enable NUCARE_ISOLATED until the target deployment and database have been verified as synthetic.
