const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, fixtures, database } = require('../../helpers/workflow');

test('Student cancels pending booking and its slot becomes available again',async({page})=>{
  const marker='QA cancel '+randomUUID();
  const slot=database("INSERT INTO medical_professional_availability (MedProfID,AvailableDate,StartTime,EndTime,SlotDurationMinutes,AvailabilityStatus,Notes) VALUES (?,'2032-01-05','09:00:00','09:30:00',30,'Unavailable',?)",[fixtures.doctor.medProfId,marker]).id;
  const booking=database("INSERT INTO bookings (SchoolPersonID,MedProfID,AvailabilityID,BookingType,ServiceType,AppointmentDate,AppointmentStart,AppointmentEnd,ReasonForVisit,BookingStatus) VALUES (?,?,?,'Appointment','General Check-up','2032-01-05','09:00:00','09:30:00',?,'Pending')",[fixtures.student.personId,fixtures.doctor.medProfId,slot,marker]).id;
  try{
    await login(page,'student');
    await page.goto('frontend/student/dashboard/my_schedule.php');
    await page.locator('[data-id="'+booking+'"]').click();
    await page.getByRole('button',{name:/Yes, Cancel It/}).click();
    await expect(page).toHaveURL(/cancelled=1/);
    expect(database('SELECT BookingStatus FROM bookings WHERE BookingID=?',[booking]).rows[0].BookingStatus).toBe('Cancelled');
    expect(database('SELECT AvailabilityStatus FROM medical_professional_availability WHERE AvailabilityID=?',[slot]).rows[0].AvailabilityStatus).toBe('Available');
  }finally{database('DELETE FROM bookings WHERE BookingID=?',[booking]);database('DELETE FROM medical_professional_availability WHERE AvailabilityID=?',[slot]);}
});
