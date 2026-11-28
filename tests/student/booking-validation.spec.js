const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, fixtures, database } = require('../../helpers/workflow');

for (const scenario of ['past date','duplicate occupied slot']) {
  test('Booking backend rejects ' + scenario, async ({page}) => {
    const marker='QA invalid booking '+randomUUID();
    const date=scenario==='past date'?'2000-01-03':'2030-01-07';
    const slot=database("INSERT INTO medical_professional_availability (MedProfID,AvailableDate,StartTime,EndTime,SlotDurationMinutes,AvailabilityStatus,Notes) VALUES (?,?,'09:00:00','09:30:00',30,'Available',?)",[fixtures.nurse.medProfId,date,marker]).id;
    try {
      await login(page,'student');
      await page.goto('frontend/student/dashboard/my_schedule.php');
      const form={book_appointment:'1',med_prof_id:String(fixtures.nurse.medProfId),availability_id:String(slot),appointment_date:date,appointment_start:'09:00:00',appointment_end:'09:30:00',service_type:'General Consultation',reason_for_visit:marker,booking_type:'Appointment'};
      await page.request.post('frontend/student/dashboard/my_schedule.php',{form});
      if(scenario==='duplicate occupied slot') await page.request.post('frontend/student/dashboard/my_schedule.php',{form});
      const count=database('SELECT COUNT(*) AS total FROM bookings WHERE ReasonForVisit=?',[marker]).rows[0].total;
      expect(Number(count), 'Backend must enforce date/slot constraints even when browser validation is bypassed').toBe(scenario==='past date'?0:1);
    } finally {
      database('DELETE FROM bookings WHERE ReasonForVisit=?',[marker]);
      database('DELETE FROM medical_professional_availability WHERE AvailabilityID=?',[slot]);
    }
  });
}
