# Findings

No confirmed application defects from the completed safe checks.

QA-001 ï¿½ Test discovery error, fixed: glob included top-level legacy scripts. Replaced with explicit role-folder regular expression; rerun selected 66 intended cases.

INV-001 ï¿½ Medicine print, unconfirmed: legacy sample clicked Print after editing its unique medicine; popup stayed about:blank during the five-second URL assertion. Expected individual_medicine_output.php?id=<id>. Source assets/js/medicine.js lines 718ï¿½719 opens that endpoint. Could be browser PDF handling, request failure, or application behavior. Reproduce in an isolated database and inspect response status/content type before classifying. No assertion was weakened.

ENV-001 ï¿½ Isolation blocker: PDO, mysqli and model connection files hardcode nucaredb; no verified synthetic database or authenticated role fixtures were established. Existing deployment is outside writable workspace. Mutation tests must remain disabled until a workspace-hosted isolated instance is configured and verified.

Safety incident: initial test discovery executed existing medicine sample against current database. Exact UUID record cleanup verified at medicines table; no broad cleanup performed.
## Confirmed application defects — isolated runtime

### BUG-001 — High — Past-date bookings accepted
- Reproduction: authenticated Student POST to `frontend/student/dashboard/my_schedule.php` with `book_appointment=1`, a synthetic provider/availability, and date `2000-01-03`.
- Expected: reject and persist zero bookings. Actual: one booking persisted.
- Evidence: `tests/student/booking-validation.spec.js`, past-date case, actual count 1 versus expected 0.
- Root cause: booking POST handler checks presence only, then INSERTs; no server-side past-date check.
- Suggested fix: validate date/time and availability server-side inside a transaction.
- Status: Open; application source unchanged. UUID records cleaned up.

### BUG-002 — High — Duplicate occupied-slot bookings accepted
- Reproduction: submit the same valid booking form twice for one availability ID.
- Expected: one booking. Actual: two bookings persisted despite slot becoming Unavailable.
- Root cause: INSERT does not lock/revalidate availability or enforce uniqueness/capacity.
- Evidence: duplicate-slot test, actual count 2 versus expected 1.
- Suggested fix: lock slot, revalidate state and capacity atomically, add appropriate database constraint/idempotency.
- Status: Open; exact synthetic records cleaned up.

### BUG-003 — High — Student profile save deletes family history
- Reproduction: seed one synthetic family-history row; log in as that Student; change address; Save Profile; reload; query family-history row.
- Expected: address saved and family history preserved. Actual: address saved, family history deleted.
- Root cause: `frontend/student/dashboard/profile.php` always sends `family_history=[]`; `backend/ajax/profile_info.ajax.php` unconditionally calls `familyHistoryReplace`.
- Evidence: `tests/student/profile-persistence.spec.js`, expected one row, received zero.
- Suggested fix: omit family-history replacement from profile-only saves or preserve unchanged history explicitly.
- Status: Open; source unchanged. Test-owned state restored.

## Test corrections
- Admin RBAC page is Super Admin-only; expected 403 is correct.
- Student import is POST-only; expected GET 405 is correct.
- Reset expiry is evaluated by PHP using Europe/Berlin, while MySQL NOW uses another clock timezone. Test now checks the same PHP timestamp semantics rather than treating MySQL comparison as the application contract. Independent reset and token reuse tests passed.
### BUG-004 — High — Expired medicine can be dispensed by backend
- Reproduction: create synthetic inventory with ExpiryDate 2000-01-01 and quantity 10; POST completed consultation with quantity 3.
- Expected: rejection and transaction rollback. Actual: ok=true and medicines_given=1.
- Root cause: stock locking query reads Quantity and Status but does not read or validate ExpiryDate. The search UI excludes expired stock, but direct requests bypass it.
- Evidence: tests/nurse/dispensing.spec.js expired-stock case. Exact synthetic inventory and visit removed in finally.
- Suggested fix: enforce expiry/status while holding the inventory row lock.
- Status: Open.

### BUG-005 — High — Completed consultation accepts replayed dispensing
- Reproduction: save completed synthetic consultation with 3 units, then repeat the same request.
- Expected: completed read-only transaction rejects replay or returns an idempotent result. Actual: second response ok=true.
- Root cause: save endpoint updates the visit and loops through dispensing without checking saved completion state or idempotency.
- Evidence: completed-visit replay regression; next rerun checks the second stock balance as well.
- Suggested fix: validate state transitions under a lock and make dispensing idempotent.
- Status: Open.
### BUG-006 — High — Valid CSV import fails on current schema
- Reproduction: Admin uploads a valid five-column CSV through Upload and import.
- Expected: student enrollment persisted. Actual: JSON status=error, message=Import failed.
- Verified cause: import_students.php prepares INSERT INTO enrolled_students; SHOW TABLES on the actual source database and schema clone contains no enrolled_students table. The current model uses school_people/student_enrollments.
- Suggested fix: migrate import to the current schema transactionally with validation and duplicate handling.
- Status: Open. Synthetic import did not persist.

### BUG-007 — High — Settings rejects the correct password for SHA-256 accounts
- Reproduction: login successfully with a registration-compatible SHA-256 password; Settings -> enter same current password and a valid new/confirmation pair.
- Actual: Your current password is incorrect. No change persisted.
- Cause: settings verifier handles bcrypt/argon/MD5/SHA1/plaintext but not SHA-256 used by registration and reset. Its password_get_info algo check also treats null as nonzero with strict comparison on PHP 8.2.
- Suggested fix: unify password verification and migrate successful legacy logins to password_hash.
- Status: Open; test restores original synthetic hash.

### BUG-008 — Critical — Student can read another student's private record
- Reproduction: login as synthetic Student A, GET backend/ajax/get_patient_record.ajax.php?school_person_id=<Student B>.
- Expected: 403/no record. Actual: HTTP 200, ok=true, patient.schoolID matches Student B.
- Verified cause: endpoint only enforces Records/access; copied current Student role has access, and endpoint does not restrict SchoolPersonID to the student's own session identity.
- Evidence: tests/security/authenticated-permissions.spec.js confirms status, success flag, and exact other-student identifier. Only synthetic data used.
- Suggested fix: enforce record ownership for patient roles at backend; retain broader access only for authorized clinical roles.
- Status: Open.

### BUG-009 — High — Booked slots disappear from nurse schedule UI
- Reproduction: nurse creates Doctor slot, Student books it, nurse reloads and selects Doctor/week.
- Expected: booking chip and approval action. Actual: no booking chip.
- Cause: booking POST marks availability Unavailable; get_slots returns disabled=true with booking data; schedule.js buildGrid only renders booking chips inside !slot.disabled. Requests list JavaScript exists but bookingRequestsList is absent in schedule.php.
- Evidence: cross-role UI test reached persisted Pending booking, then could not find exact booking chip; source conditions verified.
- Suggested fix: render existing booking regardless of availability; distinguish availability for new booking from ability to manage existing booking.
- Status: Open; independent API transition tests continue.
### BUG-010 — High — Cancelled booking can return to Approved
- Reproduction: authenticated nurse posts respond_booking/accept for an existing Cancelled booking.
- Expected: rejected transition, status remains Cancelled. Actual: status=ok; persisted status becomes Approved.
- Root cause: respondBooking reads BookingStatus but does not enforce Pending before the accept UPDATE.
- Evidence: tests/end-to-end/booking-transitions.spec.js cancelled case, response and database assertions both fail.
- Status: Open; exact fixtures cleaned up.

### BUG-011 — High — Session cookie missing HttpOnly
- Reproduction: GET the original deployment login page and inspect Set-Cookie attributes; also log into the isolated replica.
- Actual: original login cookie lacks HttpOnly and explicit SameSite; browser login cookie httpOnly=false.
- Cause: login/session pages start PHP sessions before the shared security helper can set session cookie options.
- Suggested fix: configure session cookie attributes before every session_start or centrally in deployment settings, and regenerate session on authentication.
- Status: Open. Inactivity and cross-site denial checks are being run independently using soft assertions so cookie failure does not prevent them.
### BUG-012 — High — Newly registered walk-in does not load into consultation
- Reproduction: Nurse searches Guard/Visitor/ROMAC, registers a new no-School-ID patient through the prompted modal.
- Expected: new patient automatically loads and consultation starts (the server success message promises this).
- Actual: record is saved, but patient banner remains '-' and consultation does not start.
- Root cause: consultation_walkin.js re-searches numeric SchoolPersonID; patient_search.ajax.php numeric-search branch excludes NULL SchoolID and non-Student/Faculty/Staff people. Type search handles these people, but automatic handoff uses the incompatible branch.
- Evidence: all three walk-in UI tests confirmed persisted null-School-ID records then failed the banner assertion.
- Suggested fix: pass the returned patient object to the consultation loader, or support authorized exact-ID lookup for the allowed walk-in types.
- Status: Open. Tests continue through type-search selection and remove only their unique synthetic records.
