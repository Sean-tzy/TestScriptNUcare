const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, fixtures, database } = require('../../helpers/workflow');

test('Anonymous visitors cannot read clinical notifications',async({request})=>{
  const marker='QA privacy '+randomUUID();
  const booking=database("INSERT INTO bookings (SchoolPersonID,MedProfID,BookingType,ServiceType,AppointmentDate,AppointmentStart,AppointmentEnd,ReasonForVisit,BookingStatus) VALUES (?,?,'Appointment','General Check-up','2032-01-05','09:00:00','09:30:00',?,'Pending')",[fixtures.student.personId,fixtures.doctor.medProfId,marker]).id;
  try{
    const response=await request.get('backend/ajax/medical_staff_notifications.ajax.php');
    const body=await response.json();
    expect.soft([401,403],'Notifications must require a clinical session').toContain(response.status());
    expect.soft(body.success,'Anonymous response must not succeed').not.toBe(true);
    expect((body.notifications||[]).some(n=>Number(n.booking_id)===Number(booking)),'Anonymous response must not include synthetic patient booking').toBe(false);
  }finally{database('DELETE FROM bookings WHERE BookingID=?',[booking]);}
});

test('Students cannot access clinic-wide staff dashboard data',async({page})=>{
  await login(page,'student');
  const response=await page.request.get('backend/ajax/medical_staff_dashboard.ajax.php');
  const body=await response.json();
  expect.soft([401,403]).toContain(response.status());
  expect(body.ok,'Student must not receive clinic-wide activity and patient aggregates').not.toBe(true);
});
