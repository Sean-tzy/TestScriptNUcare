# Resume checkpoint

Source: C:/laragon/www/NUcare_Health_system
Last completed phase: safe boundary and synthetic backend regression execution.
Result: 65 passed, 0 failed, 1 blocked placeholder. Full plan INCOMPLETE.

Read TEST-RESULTS.md and BUG-REPORT.md before resuming. Original samples remain outside configured test discovery. Do not run them on nucaredb.

Next: establish a separate workspace-hosted application instance and empty synthetic database; adapt all hardcoded connection paths there; provision synthetic Admin/Nurse/Student fixtures via environment credentials; port medicine/records/reports samples with tracked exact-ID cleanup; implement and run authenticated workflows and full booking state transitions. Verify related inventory cleanup from initial run UUID noted in results before new mutations.

Repeat safe suite: npm.cmd run test:all. Target folders with test:admin, test:nurse, test:student, test:e2e, test:security, test:regression.

Latest verification: headed suite completed, 65 passed / 1 skipped, 18.7 seconds. Full authenticated workflow implementation remains outstanding.

Visible demonstration completed: npm.cmd run test:demo; 2 passed in 35.8 seconds, headed, one worker, 650ms slowMo. Nurse filters/form cancellation and student login/reload/logout covered. Scripts organized by role; original recordings moved to samples/legacy. Full isolated lifecycle remains outstanding.

Active expansion: isolated app localhost:8097, schema-only database with synthetic fixtures. Registration and consultation persistence passed. Email SMTP response success; timezone assertion corrected to PHP clock. Admin deactivate/reactivate passed. Past-date and duplicate-slot backend booking tests failed; investigating confirmed defects. Continuous headed batches in progress.

2026-11-28T06:22:34.509Z | failed | Visible cross-role booking: nurse opens schedule, student books, nurse approves, student verifies
2026-11-28T06:22:47.390Z | passed | Medicine dispensing: normal deduction
2026-11-28T06:22:56.039Z | passed | Medicine dispensing: insufficient stock rollback
2026-11-28T06:23:06.241Z | failed | Medicine dispensing: expired stock rejection
2026-11-28T06:23:27.812Z | failed | Medicine dispensing: completed visit replay
2026-11-28T06:24:34.148Z | passed | NU Care Medicine lifecycle
2026-11-28T06:24:47.087Z | passed | Reports filters, totals, search, date validation, and real PDF export
2026-11-28T06:25:45.626Z | failed | Admin imports a valid synthetic CSV and sees persisted enrollment
2026-11-28T06:26:20.738Z | failed | Visible cross-role booking: nurse opens schedule, student books, nurse approves, student verifies
2026-11-28T06:26:37.656Z | failed | Nurse searches records, opens all history tabs, creates/edits/deletes family history
2026-11-28T06:26:54.875Z | failed | Nurse changes password, signs in again, and rejects incorrect current password
2026-11-28T06:27:03.440Z | failed | student cannot escalate role assignments or read unauthorized patient records
2026-11-28T06:27:11.287Z | passed | nurse cannot escalate role assignments or read unauthorized patient records
2026-11-28T06:28:51.016Z | failed | Visible cross-role booking: nurse opens schedule, student books, nurse approves, student verifies
2026-11-28T06:29:25.496Z | failed | Nurse finds a patient, records vitals, completes consultation and verifies persistence
2026-11-28T06:29:52.361Z | failed | Nurse searches records, opens all history tabs, creates/edits/deletes family history
2026-11-28T06:30:05.834Z | failed | Nurse changes password, signs in again, and rejects incorrect current password
2026-11-28T06:30:12.955Z | failed | student cannot escalate role assignments or read unauthorized patient records
2026-11-28T06:30:20.132Z | passed | nurse cannot escalate role assignments or read unauthorized patient records
2026-11-28T10:59:31.282Z | passed | Nurse finds a patient, records vitals, completes consultation and verifies persistence
2026-11-28T10:59:51.523Z | passed | Nurse searches records, opens all history tabs, creates/edits/deletes family history
2026-11-28T11:00:25.000Z | passed | Clinical service UI and persistence: Physical Examination
2026-11-28T11:00:42.292Z | passed | Clinical service UI and persistence: Dental
2026-11-28T11:00:59.479Z | passed | Clinical service UI and persistence: Wound Care
2026-11-28T11:01:17.721Z | passed | Clinical service UI and persistence: Sent Home
2026-11-28T11:01:40.940Z | passed | Clinical service UI and persistence: Medical Certificate
2026-11-28T11:01:44.293Z | passed | Booking backend lifecycle with separate role sessions: approve
2026-11-28T11:02:00.226Z | passed | Booking backend lifecycle with separate role sessions: decline
2026-11-28T11:02:15.591Z | passed | Booking backend lifecycle with separate role sessions: reschedule accepted
2026-11-28T11:02:32.422Z | passed | Booking backend lifecycle with separate role sessions: reschedule declined
2026-11-28T11:02:44.465Z | failed | Session cookie protection, inactivity expiry, and rejected cross-site mutation
2026-11-28T11:02:49.080Z | failed | Booking backend lifecycle with separate role sessions: cancelled cannot be approved
2026-11-28T11:03:04.650Z | failed | Dashboard KPI totals, daily/weekly/monthly trends, notifications and failed-request recovery
2026-11-28T11:05:30.071Z | failed | Super Admin assigns and revokes permission on an isolated test role
2026-11-28T11:05:46.119Z | passed | Dashboard KPI totals, daily/weekly/monthly trends, notifications and failed-request recovery
Clinical service batch: all 5 passed (PE, Dental, Wound Care, Sent Home, Certificate PDF). Normal consultation + dispensing and records family-history CRUD passed. Booking approve/decline/reschedule backend paths passed; cancelled-to-approved transition is confirmed bug. Original-deployment cookie attributes verified without reading patient data.

2026-11-28T11:06:11.213Z | failed | Register Guard walk-in without School ID through consultation UI
2026-11-28T11:06:43.817Z | failed | Register Visitor walk-in without School ID through consultation UI
2026-11-28T11:07:15.885Z | failed | Register ROMAC walk-in without School ID through consultation UI
2026-11-28T11:07:41.652Z | failed | Super Admin assigns and revokes permission on unused synthetic Faculty role
2026-11-28T11:07:41.782Z | failed | Session cookie protection, inactivity expiry, and rejected cross-site mutation
2026-11-28T11:07:56.282Z | passed | Term lifecycle audit previews a synthetic CSV without changing accounts
2026-11-28T11:09:07.492Z | failed | Super Admin assigns and revokes permission on unused synthetic Faculty role
2026-11-28T11:09:32.450Z | failed | Register Guard walk-in without School ID through consultation UI
2026-11-28T11:09:58.037Z | failed | Register Visitor walk-in without School ID through consultation UI
2026-11-28T11:10:28.366Z | failed | Register ROMAC walk-in without School ID through consultation UI

START full-visible-2026-11-28T11-12-31-444Z � headed, one worker, slowMo 600ms, independent failures continue.

2026-11-28T11:12:36.194Z | passed | Anonymous access denied: frontend/admin/audit_logs.php
2026-11-28T11:12:36.269Z | passed | Anonymous access denied: frontend/admin/dashboard/admin_dashboard.php
2026-11-28T11:12:36.340Z | passed | Anonymous access denied: frontend/admin/import_students.php
2026-11-28T11:12:36.419Z | passed | Anonymous access denied: frontend/admin/rbac_management.php
2026-11-28T11:12:36.470Z | passed | Anonymous access denied: frontend/admin/reports.php
2026-11-28T11:12:36.520Z | passed | Anonymous access denied: frontend/admin/upload_students.php
2026-11-28T11:12:36.582Z | passed | Anonymous access denied: frontend/admin/user_management.php
2026-11-28T11:12:55.053Z | passed | Admin searches exact account, deactivates it, verifies login rejection, and reactivates it
2026-11-28T11:13:02.327Z | passed | admin: audit-logs loads after login, survives reload, and exposes usable controls
2026-11-28T11:13:09.093Z | passed | admin: dashboard loads after login, survives reload, and exposes usable controls
2026-11-28T11:13:14.872Z | passed | Admin is denied Super Admin-only permission management
2026-11-28T11:13:29.873Z | passed | Super Admin assigns and revokes permission on unused synthetic Faculty role
2026-11-28T11:13:37.083Z | passed | admin: reports loads after login, survives reload, and exposes usable controls
2026-11-28T11:13:47.385Z | failed | Admin imports a valid synthetic CSV and sees persisted enrollment
2026-11-28T11:14:00.972Z | passed | Student import rejects GET and missing upload without changing records
2026-11-28T11:14:09.103Z | passed | admin: student-upload loads after login, survives reload, and exposes usable controls
2026-11-28T11:14:17.033Z | passed | admin: user-management loads after login, survives reload, and exposes usable controls
2026-11-28T11:15:01.900Z | failed | Visible cross-role booking: nurse opens schedule, student books, nurse approves, student verifies
2026-11-28T11:15:23.319Z | passed | Booking backend lifecycle with separate role sessions: approve
2026-11-28T11:15:38.829Z | passed | Booking backend lifecycle with separate role sessions: decline
2026-11-28T11:15:53.813Z | passed | Booking backend lifecycle with separate role sessions: reschedule accepted
2026-11-28T11:16:09.609Z | passed | Booking backend lifecycle with separate role sessions: reschedule declined
2026-11-28T11:16:24.017Z | failed | Booking backend lifecycle with separate role sessions: cancelled cannot be approved
2026-11-28T11:16:26.131Z | passed | Anonymous access denied: frontend/medical_staff/consultation/consultation.php
2026-11-28T11:16:26.223Z | passed | Anonymous access denied: frontend/medical_staff/dashboard/medical_staff_dashboard.php
2026-11-28T11:16:26.310Z | passed | Anonymous access denied: frontend/medical_staff/medicine/medicine.php
2026-11-28T11:16:26.408Z | passed | Anonymous access denied: frontend/medical_staff/records/records.php
2026-11-28T11:16:26.464Z | passed | Anonymous access denied: frontend/medical_staff/reports/reports.php
2026-11-28T11:16:26.521Z | passed | Anonymous access denied: frontend/medical_staff/schedule/schedule.php
2026-11-28T11:16:26.603Z | passed | Anonymous access denied: frontend/medical_staff/settings/my_profile.php
2026-11-28T11:16:26.665Z | passed | Anonymous access denied: frontend/medical_staff/settings/settings.php
2026-11-28T11:16:58.490Z | passed | Clinical service UI and persistence: Physical Examination
2026-11-28T11:17:16.241Z | passed | Clinical service UI and persistence: Dental
2026-11-28T11:17:35.454Z | passed | Clinical service UI and persistence: Wound Care
2026-11-28T11:17:57.971Z | passed | Clinical service UI and persistence: Sent Home
2026-11-28T11:18:17.342Z | passed | Clinical service UI and persistence: Medical Certificate
2026-11-28T11:18:49.318Z | passed | Nurse finds a patient, records vitals, completes consultation and verifies persistence
2026-11-28T11:19:00.825Z | passed | Dashboard KPI totals, daily/weekly/monthly trends, notifications and failed-request recovery
2026-11-28T11:19:07.782Z | passed | nurse: dashboard loads after login, survives reload, and exposes usable controls
2026-11-28T11:19:16.633Z | passed | Medicine dispensing: normal deduction
2026-11-28T11:19:25.793Z | passed | Medicine dispensing: insufficient stock rollback
2026-11-28T11:19:35.111Z | failed | Medicine dispensing: expired stock rejection
2026-11-28T11:19:51.676Z | failed | Medicine dispensing: completed visit replay
2026-11-28T11:20:02.930Z | passed | Term lifecycle audit previews a synthetic CSV without changing accounts
2026-11-28T11:21:06.048Z | passed | NU Care Medicine lifecycle
2026-11-28T11:21:22.082Z | passed | Nurse medicine � visible filters and form cancellation
2026-11-28T11:21:28.319Z | passed | nurse: profile loads after login, survives reload, and exposes usable controls
2026-11-28T11:21:45.706Z | passed | Nurse searches records, opens all history tabs, creates/edits/deletes family history
2026-11-28T11:21:51.972Z | passed | nurse: records loads after login, survives reload, and exposes usable controls
2026-11-28T11:22:04.237Z | passed | Reports filters, totals, search, date validation, and real PDF export
2026-11-28T11:22:10.549Z | passed | nurse: reports loads after login, survives reload, and exposes usable controls
2026-11-28T11:22:17.163Z | passed | nurse: schedule loads after login, survives reload, and exposes usable controls
2026-11-28T11:22:27.607Z | failed | Nurse changes password, signs in again, and rejects incorrect current password
2026-11-28T11:22:39.204Z | passed | nurse: settings loads after login, survives reload, and exposes usable controls
2026-11-28T11:22:59.242Z | failed | Register Guard walk-in without School ID through consultation UI
2026-11-28T11:23:22.505Z | failed | Register Visitor walk-in without School ID through consultation UI
2026-11-28T11:23:45.481Z | failed | Register ROMAC walk-in without School ID through consultation UI
2026-11-28T11:23:46.723Z | passed | dashboard-periods existing synthetic regression
2026-11-28T11:23:47.074Z | passed | record-affiliation existing synthetic regression
2026-11-28T11:23:47.453Z | passed | clinic-reports existing synthetic regression
2026-11-28T11:23:50.503Z | passed | clinic-report-pdf existing synthetic regression
2026-11-28T11:23:50.622Z | passed | get anonymous denied: backend/ajax/consultation/create_transaction.ajax.php
2026-11-28T11:23:50.663Z | passed | post anonymous denied: backend/ajax/consultation/create_transaction.ajax.php
2026-11-28T11:23:50.698Z | passed | get anonymous denied: backend/ajax/consultation/get_transaction.ajax.php
2026-11-28T11:23:50.744Z | passed | post anonymous denied: backend/ajax/consultation/get_transaction.ajax.php
2026-11-28T11:23:50.780Z | passed | get anonymous denied: backend/ajax/consultation/list_transactions.ajax.php
2026-11-28T11:23:50.822Z | passed | post anonymous denied: backend/ajax/consultation/list_transactions.ajax.php
2026-11-28T11:23:50.852Z | passed | get anonymous denied: backend/ajax/consultation/patient_search.ajax.php
2026-11-28T11:23:50.894Z | passed | post anonymous denied: backend/ajax/consultation/patient_search.ajax.php
2026-11-28T11:23:50.931Z | passed | get anonymous denied: backend/ajax/consultation/save_consultation.ajax.php
2026-11-28T11:23:50.972Z | passed | post anonymous denied: backend/ajax/consultation/save_consultation.ajax.php
2026-11-28T11:23:51.010Z | passed | get anonymous denied: backend/ajax/consultation/search_medicine.ajax.php
2026-11-28T11:23:51.038Z | passed | post anonymous denied: backend/ajax/consultation/search_medicine.ajax.php
2026-11-28T11:23:51.080Z | passed | get anonymous denied: backend/ajax/consultation/serve_attachment.ajax.php
2026-11-28T11:23:51.109Z | passed | post anonymous denied: backend/ajax/consultation/serve_attachment.ajax.php
2026-11-28T11:23:51.148Z | passed | get anonymous denied: backend/ajax/Dashboard.ajax.php
2026-11-28T11:23:51.185Z | passed | post anonymous denied: backend/ajax/Dashboard.ajax.php
2026-11-28T11:23:51.219Z | passed | get anonymous denied: backend/ajax/dashboard_logbook.ajax.php
2026-11-28T11:23:51.259Z | passed | post anonymous denied: backend/ajax/dashboard_logbook.ajax.php
2026-11-28T11:23:51.297Z | passed | get anonymous denied: backend/ajax/dashboard_stats.ajax.php
2026-11-28T11:23:51.339Z | passed | post anonymous denied: backend/ajax/dashboard_stats.ajax.php
2026-11-28T11:23:51.374Z | passed | get anonymous denied: backend/ajax/get_patient_record.ajax.php
2026-11-28T11:23:51.418Z | passed | post anonymous denied: backend/ajax/get_patient_record.ajax.php
2026-11-28T11:23:51.451Z | passed | get anonymous denied: backend/ajax/get_records.ajax.php
2026-11-28T11:23:51.483Z | passed | post anonymous denied: backend/ajax/get_records.ajax.php
2026-11-28T11:23:51.517Z | passed | get anonymous denied: backend/ajax/medical_staff_reports.ajax.php
2026-11-28T11:23:51.547Z | passed | post anonymous denied: backend/ajax/medical_staff_reports.ajax.php
2026-11-28T11:23:51.581Z | passed | get anonymous denied: backend/ajax/medicine_ajax.php
2026-11-28T11:23:51.613Z | passed | post anonymous denied: backend/ajax/medicine_ajax.php
2026-11-28T11:23:51.644Z | passed | get anonymous denied: backend/ajax/rbac_get_permissions.ajax.php
2026-11-28T11:23:51.682Z | passed | post anonymous denied: backend/ajax/rbac_get_permissions.ajax.php
2026-11-28T11:23:51.721Z | passed | get anonymous denied: backend/ajax/rbac_save_permissions.ajax.php
2026-11-28T11:23:51.749Z | passed | post anonymous denied: backend/ajax/rbac_save_permissions.ajax.php
2026-11-28T11:23:51.777Z | passed | get anonymous denied: backend/ajax/records_patient_info_save.ajax.php
2026-11-28T11:23:51.806Z | passed | post anonymous denied: backend/ajax/records_patient_info_save.ajax.php
2026-11-28T11:23:51.835Z | passed | get anonymous denied: backend/ajax/register_walkin.ajax.php
2026-11-28T11:23:51.863Z | passed | post anonymous denied: backend/ajax/register_walkin.ajax.php
2026-11-28T11:23:51.893Z | passed | get anonymous denied: backend/ajax/schedule.ajax.php
2026-11-28T11:23:51.925Z | passed | post anonymous denied: backend/ajax/schedule.ajax.php
2026-11-28T11:24:02.081Z | failed | student cannot escalate role assignments or read unauthorized patient records
2026-11-28T11:24:11.057Z | passed | nurse cannot escalate role assignments or read unauthorized patient records
2026-11-28T11:24:11.229Z | passed | empty credentials rejected by backend
2026-11-28T11:24:14.329Z | passed | login required fields and error-free rendering
2026-11-28T11:24:20.155Z | failed | Session cookie protection, inactivity expiry, and rejected cross-site mutation
2026-11-28T11:24:21.228Z | passed | Anonymous access denied: frontend/student/dashboard/my_records.php
2026-11-28T11:24:21.270Z | passed | Anonymous access denied: frontend/student/dashboard/my_schedule.php
2026-11-28T11:24:21.311Z | passed | Anonymous access denied: frontend/student/dashboard/patient_dashboard.php
2026-11-28T11:24:21.373Z | passed | Anonymous access denied: frontend/student/dashboard/profile.php
2026-11-28T11:24:21.411Z | passed | Anonymous access denied: frontend/student/dashboard/student_dashboard.php
2026-11-28T11:24:21.448Z | passed | Anonymous access denied: frontend/student/dashboard/update_password.php
2026-11-28T11:24:31.187Z | passed | Student login and logout � visible demonstration
2026-11-28T11:24:39.018Z | failed | Booking backend rejects past date
2026-11-28T11:24:50.734Z | failed | Booking backend rejects duplicate occupied slot
2026-11-28T11:25:01.227Z | passed | student: dashboard loads after login, survives reload, and exposes usable controls
2026-11-28T11:25:07.750Z | passed | student: history loads after login, survives reload, and exposes usable controls
2026-11-28T11:25:20.534Z | passed | Forgot password submits a real reset email for the synthetic account
2026-11-28T11:25:31.115Z | passed | Reset password UI changes credentials; old password and token reuse rejected
2026-11-28T11:25:31.334Z | passed | Unknown email and invalid reset token rejected
2026-11-28T11:25:40.779Z | failed | Student profile saves and reloads without deleting existing family history
2026-11-28T11:25:50.843Z | passed | student: profile loads after login, survives reload, and exposes usable controls
2026-11-28T11:26:00.865Z | passed | Create account through registration form and verify database role
2026-11-28T11:26:01.751Z | passed | Registration backend rejects invalid inputs without creating a user
2026-11-28T11:26:08.332Z | passed | student: schedule loads after login, survives reload, and exposes usable controls
END full-visible-2026-11-28T11-12-31-444Z {"startTime":"2026-11-28T11:12:33.236Z","duration":815954.657,"expected":109,"skipped":0,"unexpected":14,"flaky":0}

2026-11-28T12:51:07.491Z | passed | Anonymous access denied: frontend/admin/audit_logs.php
2026-11-28T12:51:07.612Z | passed | Anonymous access denied: frontend/admin/dashboard/admin_dashboard.php
2026-11-28T12:51:07.734Z | passed | Anonymous access denied: frontend/admin/import_students.php
2026-11-28T12:51:07.874Z | passed | Anonymous access denied: frontend/admin/rbac_management.php
2026-11-28T12:51:07.984Z | passed | Anonymous access denied: frontend/admin/reports.php
2026-11-28T12:51:08.062Z | passed | Anonymous access denied: frontend/admin/upload_students.php
2026-11-28T12:51:08.179Z | passed | Anonymous access denied: frontend/admin/user_management.php
2026-11-28T12:51:31.953Z | passed | Anonymous access denied: frontend/admin/audit_logs.php
2026-11-28T12:51:32.086Z | passed | Anonymous access denied: frontend/admin/dashboard/admin_dashboard.php
2026-11-28T12:51:32.179Z | passed | Anonymous access denied: frontend/admin/import_students.php
2026-11-28T12:51:32.363Z | passed | Anonymous access denied: frontend/admin/rbac_management.php
2026-11-28T12:51:32.437Z | passed | Anonymous access denied: frontend/admin/reports.php
2026-11-28T12:51:32.520Z | passed | Anonymous access denied: frontend/admin/upload_students.php
2026-11-28T12:51:32.611Z | passed | Anonymous access denied: frontend/admin/user_management.php
2026-11-28T12:51:44.343Z | passed | Admin searches exact account, deactivates it, verifies login rejection, and reactivates it
2026-11-28T12:51:47.822Z | passed | admin: audit-logs loads after login, survives reload, and exposes usable controls
2026-11-28T12:51:50.811Z | passed | admin: dashboard loads after login, survives reload, and exposes usable controls
2026-11-28T12:51:52.712Z | passed | Admin is denied Super Admin-only permission management
2026-11-28T12:52:00.357Z | passed | Super Admin assigns and revokes permission on unused synthetic Faculty role
2026-11-28T12:52:03.994Z | passed | admin: reports loads after login, survives reload, and exposes usable controls
2026-11-28T12:52:26.371Z | failed | Admin assigns exactly one clinical role and synchronizes medical-professional identity
2026-11-28T12:52:31.738Z | failed | Admin imports a valid synthetic CSV and sees persisted enrollment
2026-11-28T12:52:36.475Z | passed | Student import rejects GET and missing upload without changing records
2026-11-28T12:52:39.214Z | passed | admin: student-upload loads after login, survives reload, and exposes usable controls
2026-11-28T12:52:41.691Z | passed | admin: user-management loads after login, survives reload, and exposes usable controls
2026-11-28T12:53:07.809Z | failed | Visible cross-role booking: nurse opens schedule, student books, nurse approves, student verifies
2026-11-28T12:53:17.589Z | passed | Booking backend lifecycle with separate role sessions: approve
2026-11-28T12:53:25.050Z | passed | Booking backend lifecycle with separate role sessions: decline
2026-11-28T12:53:33.125Z | passed | Booking backend lifecycle with separate role sessions: reschedule accepted
2026-11-28T12:53:42.061Z | passed | Booking backend lifecycle with separate role sessions: reschedule declined
2026-11-28T12:53:48.293Z | failed | Booking backend lifecycle with separate role sessions: cancelled cannot be approved
2026-11-28T12:53:49.870Z | passed | Anonymous access denied: frontend/medical_staff/consultation/consultation.php
2026-11-28T12:53:50.013Z | passed | Anonymous access denied: frontend/medical_staff/dashboard/medical_staff_dashboard.php
2026-11-28T12:53:50.092Z | passed | Anonymous access denied: frontend/medical_staff/medicine/medicine.php
2026-11-28T12:53:50.200Z | passed | Anonymous access denied: frontend/medical_staff/records/records.php
2026-11-28T12:53:50.259Z | passed | Anonymous access denied: frontend/medical_staff/reports/reports.php
2026-11-28T12:53:50.339Z | passed | Anonymous access denied: frontend/medical_staff/schedule/schedule.php
2026-11-28T12:53:50.425Z | passed | Anonymous access denied: frontend/medical_staff/settings/my_profile.php
2026-11-28T12:53:50.531Z | passed | Anonymous access denied: frontend/medical_staff/settings/settings.php
2026-11-28T12:54:00.205Z | passed | Clinical service UI and persistence: Physical Examination
2026-11-28T12:54:08.640Z | passed | Clinical service UI and persistence: Dental
2026-11-28T12:54:15.555Z | passed | Clinical service UI and persistence: Wound Care
2026-11-28T12:54:23.005Z | passed | Clinical service UI and persistence: Sent Home
2026-11-28T12:54:31.901Z | passed | Clinical service UI and persistence: Medical Certificate
2026-11-28T12:54:45.796Z | passed | Nurse finds a patient, records vitals, completes consultation and verifies persistence
2026-11-28T12:54:51.014Z | passed | Dashboard KPI totals, daily/weekly/monthly trends, notifications and failed-request recovery
2026-11-28T12:54:57.741Z | passed | nurse: dashboard loads after login, survives reload, and exposes usable controls
2026-11-28T12:55:08.732Z | passed | Medicine dispensing: normal deduction
2026-11-28T12:55:19.050Z | passed | Medicine dispensing: insufficient stock rollback
2026-11-28T12:55:26.609Z | failed | Medicine dispensing: expired stock rejection
2026-11-28T12:55:41.995Z | failed | Medicine dispensing: completed visit replay
2026-11-28T12:55:47.975Z | passed | Term lifecycle audit previews a synthetic CSV without changing accounts
2026-11-28T12:55:57.063Z | passed | Lifecycle audit executes one new synthetic enrollment while preserving every existing account
2026-11-28T12:56:15.562Z | passed | NU Care Medicine lifecycle
2026-11-28T12:56:22.741Z | passed | Nurse medicine � visible filters and form cancellation
2026-11-28T12:56:27.247Z | passed | nurse: profile loads after login, survives reload, and exposes usable controls
2026-11-28T12:56:39.558Z | passed | Nurse searches records, opens all history tabs, creates/edits/deletes family history
2026-11-28T12:56:43.901Z | passed | nurse: records loads after login, survives reload, and exposes usable controls
2026-11-28T12:56:49.609Z | passed | Reports filters, totals, search, date validation, and real PDF export
2026-11-28T12:56:54.460Z | passed | nurse: reports loads after login, survives reload, and exposes usable controls
2026-11-28T12:56:57.587Z | passed | nurse: schedule loads after login, survives reload, and exposes usable controls
2026-11-28T12:57:02.924Z | failed | Nurse changes password, signs in again, and rejects incorrect current password
2026-11-28T12:57:09.771Z | passed | nurse: settings loads after login, survives reload, and exposes usable controls
2026-11-28T12:57:21.474Z | failed | Register Guard walk-in without School ID through consultation UI
2026-11-28T12:57:35.865Z | failed | Register Visitor walk-in without School ID through consultation UI
2026-11-28T12:57:50.385Z | failed | Register ROMAC walk-in without School ID through consultation UI
2026-11-28T12:57:51.786Z | passed | dashboard-periods existing synthetic regression
2026-11-28T12:57:52.204Z | passed | record-affiliation existing synthetic regression
2026-11-28T12:57:52.720Z | passed | clinic-reports existing synthetic regression
2026-11-28T12:57:55.938Z | passed | clinic-report-pdf existing synthetic regression
2026-11-28T12:57:56.070Z | passed | get anonymous denied: backend/ajax/consultation/create_transaction.ajax.php
2026-11-28T12:57:56.122Z | passed | post anonymous denied: backend/ajax/consultation/create_transaction.ajax.php
2026-11-28T12:57:56.178Z | passed | get anonymous denied: backend/ajax/consultation/get_transaction.ajax.php
2026-11-28T12:57:56.513Z | passed | post anonymous denied: backend/ajax/consultation/get_transaction.ajax.php
2026-11-28T12:57:56.606Z | passed | get anonymous denied: backend/ajax/consultation/list_transactions.ajax.php
2026-11-28T12:57:56.691Z | passed | post anonymous denied: backend/ajax/consultation/list_transactions.ajax.php
2026-11-28T12:57:56.743Z | passed | get anonymous denied: backend/ajax/consultation/patient_search.ajax.php
2026-11-28T12:57:56.797Z | passed | post anonymous denied: backend/ajax/consultation/patient_search.ajax.php
2026-11-28T12:57:56.850Z | passed | get anonymous denied: backend/ajax/consultation/save_consultation.ajax.php
2026-11-28T12:57:56.914Z | passed | post anonymous denied: backend/ajax/consultation/save_consultation.ajax.php
2026-11-28T12:57:56.981Z | passed | get anonymous denied: backend/ajax/consultation/search_medicine.ajax.php
2026-11-28T12:57:57.021Z | passed | post anonymous denied: backend/ajax/consultation/search_medicine.ajax.php
2026-11-28T12:57:57.079Z | passed | get anonymous denied: backend/ajax/consultation/serve_attachment.ajax.php
2026-11-28T12:57:57.115Z | passed | post anonymous denied: backend/ajax/consultation/serve_attachment.ajax.php
2026-11-28T12:57:57.172Z | passed | get anonymous denied: backend/ajax/Dashboard.ajax.php
2026-11-28T12:57:57.216Z | passed | post anonymous denied: backend/ajax/Dashboard.ajax.php
2026-11-28T12:57:57.258Z | passed | get anonymous denied: backend/ajax/dashboard_logbook.ajax.php
2026-11-28T12:57:57.311Z | passed | post anonymous denied: backend/ajax/dashboard_logbook.ajax.php
2026-11-28T12:57:57.353Z | passed | get anonymous denied: backend/ajax/dashboard_stats.ajax.php
2026-11-28T12:57:57.408Z | passed | post anonymous denied: backend/ajax/dashboard_stats.ajax.php
2026-11-28T12:57:57.451Z | passed | get anonymous denied: backend/ajax/get_patient_record.ajax.php
2026-11-28T12:57:57.504Z | passed | post anonymous denied: backend/ajax/get_patient_record.ajax.php
2026-11-28T12:57:57.552Z | passed | get anonymous denied: backend/ajax/get_records.ajax.php
2026-11-28T12:57:57.594Z | passed | post anonymous denied: backend/ajax/get_records.ajax.php
2026-11-28T12:57:57.649Z | passed | get anonymous denied: backend/ajax/medical_staff_reports.ajax.php
2026-11-28T12:57:57.704Z | passed | post anonymous denied: backend/ajax/medical_staff_reports.ajax.php
2026-11-28T12:57:57.765Z | passed | get anonymous denied: backend/ajax/medicine_ajax.php
2026-11-28T12:57:57.826Z | passed | post anonymous denied: backend/ajax/medicine_ajax.php
2026-11-28T12:57:57.911Z | passed | get anonymous denied: backend/ajax/rbac_get_permissions.ajax.php
2026-11-28T12:57:57.937Z | passed | post anonymous denied: backend/ajax/rbac_get_permissions.ajax.php
2026-11-28T12:57:58.010Z | passed | get anonymous denied: backend/ajax/rbac_save_permissions.ajax.php
2026-11-28T12:57:58.063Z | passed | post anonymous denied: backend/ajax/rbac_save_permissions.ajax.php
2026-11-28T12:57:58.118Z | passed | get anonymous denied: backend/ajax/records_patient_info_save.ajax.php
2026-11-28T12:57:58.187Z | passed | post anonymous denied: backend/ajax/records_patient_info_save.ajax.php
2026-11-28T12:57:58.245Z | passed | get anonymous denied: backend/ajax/register_walkin.ajax.php
2026-11-28T12:57:58.321Z | passed | post anonymous denied: backend/ajax/register_walkin.ajax.php
2026-11-28T12:57:58.383Z | passed | get anonymous denied: backend/ajax/schedule.ajax.php
2026-11-28T12:57:58.453Z | passed | post anonymous denied: backend/ajax/schedule.ajax.php
2026-11-28T12:58:03.358Z | failed | student cannot escalate role assignments or read unauthorized patient records
2026-11-28T12:58:09.040Z | passed | nurse cannot escalate role assignments or read unauthorized patient records
2026-11-28T12:58:10.093Z | failed | Anonymous visitors cannot read clinical notifications
2026-11-28T12:58:15.018Z | failed | Students cannot access clinic-wide staff dashboard data
2026-11-28T12:58:16.469Z | passed | empty credentials rejected by backend
2026-11-28T12:58:18.642Z | passed | login required fields and error-free rendering
2026-11-28T12:58:21.764Z | failed | Session cookie protection, inactivity expiry, and rejected cross-site mutation
2026-11-28T12:58:23.007Z | passed | Anonymous access denied: frontend/student/dashboard/my_records.php
2026-11-28T12:58:23.087Z | passed | Anonymous access denied: frontend/student/dashboard/my_schedule.php
2026-11-28T12:58:23.160Z | passed | Anonymous access denied: frontend/student/dashboard/patient_dashboard.php
2026-11-28T12:58:23.251Z | passed | Anonymous access denied: frontend/student/dashboard/profile.php
2026-11-28T12:58:23.372Z | passed | Anonymous access denied: frontend/student/dashboard/student_dashboard.php
2026-11-28T12:58:23.444Z | passed | Anonymous access denied: frontend/student/dashboard/update_password.php
2026-11-28T12:58:27.811Z | passed | Student login and logout � visible demonstration
2026-11-28T12:58:32.541Z | failed | Booking backend rejects past date
2026-11-28T12:58:39.878Z | failed | Booking backend rejects duplicate occupied slot
2026-11-28T12:58:47.965Z | failed | Student cancels pending booking and its slot becomes available again
2026-11-28T12:58:53.061Z | passed | student: dashboard loads after login, survives reload, and exposes usable controls
2026-11-28T12:58:55.591Z | passed | student: history loads after login, survives reload, and exposes usable controls
2026-11-28T12:59:05.823Z | passed | Forgot password submits a real reset email for the synthetic account
2026-11-28T12:59:12.734Z | passed | Reset password UI changes credentials; old password and token reuse rejected
2026-11-28T12:59:12.985Z | passed | Unknown email and invalid reset token rejected
2026-11-28T12:59:20.247Z | failed | Student profile saves and reloads without deleting existing family history
2026-11-28T12:59:33.476Z | failed | Profile backend rejects future birth date
2026-11-28T13:00:12.987Z | failed | Profile backend rejects age above UI maximum
2026-11-28T13:00:30.059Z | passed | student: profile loads after login, survives reload, and exposes usable controls
2026-11-28T13:00:39.081Z | passed | Create account through registration form and verify database role
2026-11-28T13:00:39.850Z | passed | Registration backend rejects invalid inputs without creating a user
2026-11-28T13:00:44.960Z | passed | student: schedule loads after login, survives reload, and exposes usable controls
2026-11-28T13:02:58.946Z | passed | Anonymous access denied: frontend/admin/audit_logs.php
2026-11-28T13:02:59.046Z | passed | Anonymous access denied: frontend/admin/dashboard/admin_dashboard.php
2026-11-28T13:02:59.138Z | passed | Anonymous access denied: frontend/admin/import_students.php
2026-11-28T13:02:59.241Z | passed | Anonymous access denied: frontend/admin/rbac_management.php
2026-11-28T13:02:59.363Z | passed | Anonymous access denied: frontend/admin/reports.php
2026-11-28T13:02:59.411Z | passed | Anonymous access denied: frontend/admin/upload_students.php
2026-11-28T13:02:59.508Z | passed | Anonymous access denied: frontend/admin/user_management.php
2026-11-28T14:46:58.358Z | failed | Admin assigns exactly one clinical role and synchronizes medical-professional identity
2026-11-28T14:47:10.118Z | failed | Admin imports a valid synthetic CSV and sees persisted enrollment
2026-11-28T14:47:22.052Z | failed | Visible cross-role booking: nurse opens schedule, student books, nurse approves, student verifies
2026-11-28T14:47:33.532Z | failed | Booking backend lifecycle with separate role sessions: approve
2026-11-28T14:47:45.875Z | failed | Booking backend lifecycle with separate role sessions: decline
2026-11-28T14:47:59.305Z | failed | Booking backend lifecycle with separate role sessions: reschedule accepted
2026-11-28T14:48:10.961Z | failed | Booking backend lifecycle with separate role sessions: reschedule declined
2026-11-28T14:48:22.538Z | failed | Booking backend lifecycle with separate role sessions: cancelled cannot be approved
2026-11-28T14:48:35.893Z | failed | Medicine dispensing: normal deduction
2026-11-28T14:48:47.909Z | failed | Medicine dispensing: insufficient stock rollback
2026-11-28T14:48:59.898Z | failed | Medicine dispensing: expired stock rejection
2026-11-28T14:50:20.364Z | failed | Session cookie protection, inactivity expiry, and rejected cross-site mutation
2026-11-28T14:51:07.656Z | passed | Session cookie protection, inactivity expiry, and rejected cross-site mutation
2026-11-28T14:52:17.293Z | failed | Admin assigns exactly one clinical role and synchronizes medical-professional identity
2026-11-28T14:52:27.279Z | failed | Admin imports a valid synthetic CSV and sees persisted enrollment
2026-11-28T14:52:54.598Z | failed | Visible cross-role booking: nurse opens schedule, student books, nurse approves, student verifies
2026-11-28T14:53:19.595Z | passed | Booking backend lifecycle with separate role sessions: approve
2026-11-28T14:53:27.705Z | passed | Booking backend lifecycle with separate role sessions: decline
2026-11-28T14:53:39.804Z | passed | Booking backend lifecycle with separate role sessions: reschedule accepted
2026-11-28T14:53:49.342Z | passed | Booking backend lifecycle with separate role sessions: reschedule declined
2026-11-28T14:53:58.068Z | passed | Booking backend lifecycle with separate role sessions: cancelled cannot be approved
2026-11-28T14:54:19.057Z | passed | Medicine dispensing: normal deduction
2026-11-28T14:54:34.613Z | passed | Medicine dispensing: insufficient stock rollback
2026-11-28T14:54:48.005Z | passed | Medicine dispensing: expired stock rejection
2026-11-28T14:54:59.809Z | passed | Medicine dispensing: completed visit replay
2026-11-28T14:55:10.358Z | passed | Nurse changes password, signs in again, and rejects incorrect current password
2026-11-28T14:55:19.546Z | passed | Register Guard walk-in without School ID through consultation UI
2026-11-28T14:55:34.058Z | passed | Register Visitor walk-in without School ID through consultation UI
2026-11-28T14:55:49.961Z | passed | Register ROMAC walk-in without School ID through consultation UI
2026-11-28T14:55:55.261Z | passed | student cannot escalate role assignments or read unauthorized patient records
2026-11-28T14:56:01.075Z | passed | nurse cannot escalate role assignments or read unauthorized patient records
2026-11-28T14:56:05.183Z | passed | Anonymous visitors cannot read clinical notifications
2026-11-28T14:56:11.886Z | passed | Students cannot access clinic-wide staff dashboard data
2026-11-28T14:56:33.834Z | passed | Booking backend rejects past date
2026-11-28T14:56:47.546Z | passed | Booking backend rejects duplicate occupied slot
2026-11-28T14:57:05.702Z | passed | Student cancels pending booking and its slot becomes available again
2026-11-28T14:57:24.987Z | passed | Student profile saves and reloads without deleting existing family history
2026-11-28T14:57:35.460Z | passed | Profile backend rejects future birth date
2026-11-28T14:57:47.797Z | passed | Profile backend rejects age above UI maximum