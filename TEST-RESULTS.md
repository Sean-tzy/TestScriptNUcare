# Latest full visible suite

Run: full-visible-2026-11-28T11-12-31-444Z

Actual runner statistics: {"startTime":"2026-11-28T11:12:33.236Z","duration":815954.657,"expected":109,"skipped":0,"unexpected":14,"flaky":0}

| Role / folder | Passed | Failed | Skipped |
|---|---:|---:|---:|
| admin | 16 | 1 | 0 |
| nurse | 28 | 6 | 0 |
| student | 16 | 3 | 0 |
| end-to-end | 4 | 2 | 0 |
| security | 41 | 2 | 0 |
| regression | 4 | 0 | 0 |

## Cases

- **passed** admin/access.spec.js � Anonymous access denied: frontend/admin/audit_logs.php
- **passed** admin/access.spec.js � Anonymous access denied: frontend/admin/dashboard/admin_dashboard.php
- **passed** admin/access.spec.js � Anonymous access denied: frontend/admin/import_students.php
- **passed** admin/access.spec.js � Anonymous access denied: frontend/admin/rbac_management.php
- **passed** admin/access.spec.js � Anonymous access denied: frontend/admin/reports.php
- **passed** admin/access.spec.js � Anonymous access denied: frontend/admin/upload_students.php
- **passed** admin/access.spec.js � Anonymous access denied: frontend/admin/user_management.php
- **passed** admin/account-management.spec.js � Admin searches exact account, deactivates it, verifies login rejection, and reactivates it
- **passed** admin/audit-logs.spec.js � admin: audit-logs loads after login, survives reload, and exposes usable controls
- **passed** admin/dashboard.spec.js � admin: dashboard loads after login, survives reload, and exposes usable controls
- **passed** admin/permissions.spec.js � Admin is denied Super Admin-only permission management
- **passed** admin/rbac-management.spec.js � Super Admin assigns and revokes permission on unused synthetic Faculty role
- **passed** admin/reports.spec.js � admin: reports loads after login, survives reload, and exposes usable controls
- **failed** admin/student-import-workflow.spec.js � Admin imports a valid synthetic CSV and sees persisted enrollment
- **passed** admin/student-import.spec.js � Student import rejects GET and missing upload without changing records
- **passed** admin/student-upload.spec.js � admin: student-upload loads after login, survives reload, and exposes usable controls
- **passed** admin/user-management.spec.js � admin: user-management loads after login, survives reload, and exposes usable controls
- **failed** end-to-end/booking-lifecycle.spec.js � Visible cross-role booking: nurse opens schedule, student books, nurse approves, student verifies
- **passed** end-to-end/booking-transitions.spec.js � Booking backend lifecycle with separate role sessions: approve
- **passed** end-to-end/booking-transitions.spec.js � Booking backend lifecycle with separate role sessions: decline
- **passed** end-to-end/booking-transitions.spec.js � Booking backend lifecycle with separate role sessions: reschedule accepted
- **passed** end-to-end/booking-transitions.spec.js � Booking backend lifecycle with separate role sessions: reschedule declined
- **failed** end-to-end/booking-transitions.spec.js � Booking backend lifecycle with separate role sessions: cancelled cannot be approved
- **passed** nurse/access.spec.js � Anonymous access denied: frontend/medical_staff/consultation/consultation.php
- **passed** nurse/access.spec.js � Anonymous access denied: frontend/medical_staff/dashboard/medical_staff_dashboard.php
- **passed** nurse/access.spec.js � Anonymous access denied: frontend/medical_staff/medicine/medicine.php
- **passed** nurse/access.spec.js � Anonymous access denied: frontend/medical_staff/records/records.php
- **passed** nurse/access.spec.js � Anonymous access denied: frontend/medical_staff/reports/reports.php
- **passed** nurse/access.spec.js � Anonymous access denied: frontend/medical_staff/schedule/schedule.php
- **passed** nurse/access.spec.js � Anonymous access denied: frontend/medical_staff/settings/my_profile.php
- **passed** nurse/access.spec.js � Anonymous access denied: frontend/medical_staff/settings/settings.php
- **passed** nurse/clinical-services.spec.js � Clinical service UI and persistence: Physical Examination
- **passed** nurse/clinical-services.spec.js � Clinical service UI and persistence: Dental
- **passed** nurse/clinical-services.spec.js � Clinical service UI and persistence: Wound Care
- **passed** nurse/clinical-services.spec.js � Clinical service UI and persistence: Sent Home
- **passed** nurse/clinical-services.spec.js � Clinical service UI and persistence: Medical Certificate
- **passed** nurse/consultations.spec.js � Nurse finds a patient, records vitals, completes consultation and verifies persistence
- **passed** nurse/dashboard-calculations.spec.js � Dashboard KPI totals, daily/weekly/monthly trends, notifications and failed-request recovery
- **passed** nurse/dashboard.spec.js � nurse: dashboard loads after login, survives reload, and exposes usable controls
- **passed** nurse/dispensing.spec.js � Medicine dispensing: normal deduction
- **passed** nurse/dispensing.spec.js � Medicine dispensing: insufficient stock rollback
- **failed** nurse/dispensing.spec.js � Medicine dispensing: expired stock rejection
- **failed** nurse/dispensing.spec.js � Medicine dispensing: completed visit replay
- **passed** nurse/lifecycle-audit.spec.js � Term lifecycle audit previews a synthetic CSV without changing accounts
- **passed** nurse/medicine-lifecycle.spec.js � NU Care Medicine lifecycle
- **passed** nurse/medicine.spec.js � Nurse medicine � visible filters and form cancellation
- **passed** nurse/profile.spec.js � nurse: profile loads after login, survives reload, and exposes usable controls
- **passed** nurse/records-workflows.spec.js � Nurse searches records, opens all history tabs, creates/edits/deletes family history
- **passed** nurse/records.spec.js � nurse: records loads after login, survives reload, and exposes usable controls
- **passed** nurse/report-workflows.spec.js � Reports filters, totals, search, date validation, and real PDF export
- **passed** nurse/reports.spec.js � nurse: reports loads after login, survives reload, and exposes usable controls
- **passed** nurse/schedule.spec.js � nurse: schedule loads after login, survives reload, and exposes usable controls
- **failed** nurse/settings-password.spec.js � Nurse changes password, signs in again, and rejects incorrect current password
- **passed** nurse/settings.spec.js � nurse: settings loads after login, survives reload, and exposes usable controls
- **failed** nurse/walkin.spec.js � Register Guard walk-in without School ID through consultation UI
- **failed** nurse/walkin.spec.js � Register Visitor walk-in without School ID through consultation UI
- **failed** nurse/walkin.spec.js � Register ROMAC walk-in without School ID through consultation UI
- **passed** regression/business-rules.spec.js � dashboard-periods existing synthetic regression
- **passed** regression/business-rules.spec.js � record-affiliation existing synthetic regression
- **passed** regression/business-rules.spec.js � clinic-reports existing synthetic regression
- **passed** regression/business-rules.spec.js � clinic-report-pdf existing synthetic regression
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/consultation/create_transaction.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/consultation/create_transaction.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/consultation/get_transaction.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/consultation/get_transaction.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/consultation/list_transactions.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/consultation/list_transactions.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/consultation/patient_search.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/consultation/patient_search.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/consultation/save_consultation.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/consultation/save_consultation.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/consultation/search_medicine.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/consultation/search_medicine.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/consultation/serve_attachment.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/consultation/serve_attachment.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/Dashboard.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/Dashboard.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/dashboard_logbook.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/dashboard_logbook.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/dashboard_stats.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/dashboard_stats.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/get_patient_record.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/get_patient_record.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/get_records.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/get_records.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/medical_staff_reports.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/medical_staff_reports.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/medicine_ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/medicine_ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/rbac_get_permissions.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/rbac_get_permissions.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/rbac_save_permissions.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/rbac_save_permissions.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/records_patient_info_save.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/records_patient_info_save.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/register_walkin.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/register_walkin.ajax.php
- **passed** security/api-access.spec.js � get anonymous denied: backend/ajax/schedule.ajax.php
- **passed** security/api-access.spec.js � post anonymous denied: backend/ajax/schedule.ajax.php
- **failed** security/authenticated-permissions.spec.js � student cannot escalate role assignments or read unauthorized patient records
- **passed** security/authenticated-permissions.spec.js � nurse cannot escalate role assignments or read unauthorized patient records
- **passed** security/login.spec.js � empty credentials rejected by backend
- **passed** security/login.spec.js � login required fields and error-free rendering
- **failed** security/sessions.spec.js � Session cookie protection, inactivity expiry, and rejected cross-site mutation
- **passed** student/access.spec.js � Anonymous access denied: frontend/student/dashboard/my_records.php
- **passed** student/access.spec.js � Anonymous access denied: frontend/student/dashboard/my_schedule.php
- **passed** student/access.spec.js � Anonymous access denied: frontend/student/dashboard/patient_dashboard.php
- **passed** student/access.spec.js � Anonymous access denied: frontend/student/dashboard/profile.php
- **passed** student/access.spec.js � Anonymous access denied: frontend/student/dashboard/student_dashboard.php
- **passed** student/access.spec.js � Anonymous access denied: frontend/student/dashboard/update_password.php
- **passed** student/authentication.spec.js � Student login and logout � visible demonstration
- **failed** student/booking-validation.spec.js � Booking backend rejects past date
- **failed** student/booking-validation.spec.js � Booking backend rejects duplicate occupied slot
- **passed** student/dashboard.spec.js � student: dashboard loads after login, survives reload, and exposes usable controls
- **passed** student/history.spec.js � student: history loads after login, survives reload, and exposes usable controls
- **passed** student/password-recovery.spec.js � Forgot password submits a real reset email for the synthetic account
- **passed** student/password-recovery.spec.js � Reset password UI changes credentials; old password and token reuse rejected
- **passed** student/password-recovery.spec.js � Unknown email and invalid reset token rejected
- **failed** student/profile-persistence.spec.js � Student profile saves and reloads without deleting existing family history
- **passed** student/profile.spec.js � student: profile loads after login, survives reload, and exposes usable controls
- **passed** student/registration.spec.js � Create account through registration form and verify database role
- **passed** student/registration.spec.js � Registration backend rejects invalid inputs without creating a user
- **passed** student/schedule.spec.js � student: schedule loads after login, survives reload, and exposes usable controls

Failures include confirmed application defects; see BUG-REPORT.md. Passing page-load tests are not full CRUD coverage. Inbox receipt is unverified until Gmail access or user confirmation. Full parallel race-condition testing is limited by the single-threaded PHP development server.
