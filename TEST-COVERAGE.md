# Coverage inventory
Page checks below cover anonymous access only, not authenticated functionality.

- frontend/admin/audit_logs.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/admin/dashboard/admin_dashboard.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/admin/import_students.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/admin/rbac_management.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/admin/reports.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/admin/upload_students.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/admin/user_management.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/medical_staff/consultation/consultation.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/medical_staff/dashboard/medical_staff_dashboard.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/medical_staff/medicine/medicine.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/medical_staff/records/records.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/medical_staff/reports/reports.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/medical_staff/schedule/schedule.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/medical_staff/settings/my_profile.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/medical_staff/settings/settings.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/student/dashboard/my_records.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/student/dashboard/my_schedule.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/student/dashboard/patient_dashboard.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/student/dashboard/profile.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/student/dashboard/student_dashboard.php � access boundary implemented; authenticated CRUD/validation blocked
- frontend/student/dashboard/update_password.php � access boundary implemented; authenticated CRUD/validation blocked

APIs: 19 guarded endpoints, GET and empty POST denial checks.
Synthetic regression: dashboard dates/averages, affiliation, report aggregates, PDF generation.
Cross-role, capacity/concurrency, stock deductions, persistence, IDOR and authenticated session tests remain blocked by missing verified isolation and synthetic role fixtures.

Expanded executed coverage: registration with persisted Student role; real SMTP reset request; reset/password/token reuse; nurse vitals/BMI/completed consultation; medicine CRUD/validation/PDF/cleanup; report filters/search/totals/PDF; Admin deactivate/reactivate; 15 authenticated module pages; profile persistence and booking/dispensing negative cases. See BUG-REPORT.md for confirmed defects. Further workflows actively running.
