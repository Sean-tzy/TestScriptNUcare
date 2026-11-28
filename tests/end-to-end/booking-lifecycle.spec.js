const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, fixtures, database } = require('../../helpers/workflow');

test('Visible cross-role booking: nurse opens schedule, student books, nurse approves, student verifies', async ({ browser }) => {
  test.setTimeout(180000);
  const nurseContext = await browser.newContext();
  const studentContext = await browser.newContext();
  const nurse = await nurseContext.newPage();
  const student = await studentContext.newPage();
  const marker = 'QA booking ' + randomUUID();
  let bookingId;
  try {
    await test.step('NURSE OPENS NEXT MONDAY SLOT', async () => {
      await login(nurse, 'nurse');
      await nurse.goto('frontend/medical_staff/schedule/schedule.php');
      await nurse.locator('#professionalSelect').selectOption(String(fixtures.doctor.medProfId));
      await nurse.locator('#nextWeek').click();
      await nurse.locator('#scheduleBody [data-day="1"][data-time="8:00"]').click();
      await nurse.locator('#btnEnableSlot').click();
      await nurse.locator('#slotNotes').fill(marker);
      const response = nurse.waitForResponse(r => r.url().includes('/schedule.ajax.php') && r.request().method() === 'POST');
      await nurse.locator('#modalSaveBtn').click();
      expect((await (await response).json()).status).toBe('ok');
      expect(database('SELECT AvailabilityID FROM medical_professional_availability WHERE Notes=?',[marker]).rows).toHaveLength(1);
    });
    await test.step('STUDENT CHOOSES PROFESSIONAL, SLOT, SERVICE AND SUBMITS', async () => {
      await login(student, 'student');
      await student.goto('frontend/student/dashboard/my_schedule.php');
      await student.locator('#openBookModal').click();
      await student.locator('.js-prof-card[data-id="' + fixtures.doctor.medProfId + '"]').click();
      await student.locator('#bookStep1Next').click();
      await student.locator('#bkNextWeek').click();
      await student.locator('#bkScheduleBody [data-di="1"][data-tl="8:00"]').click();
      await student.locator('#bookStep2Next').click();
      await student.locator('#bServiceType').selectOption({label:'General Check-up'});
      await student.locator('#bReason').fill(marker);
      await student.locator('#bookSubmitBtn').click();
      await expect(student).toHaveURL(/booked=1/);
      const rows = database('SELECT BookingID,BookingStatus FROM bookings WHERE ReasonForVisit=?',[marker]).rows;
      expect(rows).toHaveLength(1);
      expect(rows[0].BookingStatus).toBe('Pending');
      bookingId = rows[0].BookingID;
    });
    await test.step('NURSE ACCEPTS THE EXACT BOOKING', async () => {
      await nurse.reload();
      await nurse.locator('#professionalSelect').selectOption(String(fixtures.doctor.medProfId));
      await nurse.locator('#nextWeek').click();
      await nurse.locator('[data-booking-id="' + bookingId + '"]').click();
      await expect(nurse.locator('#bookingContent')).toContainText(marker);
      await nurse.getByRole('button',{name:'Accept / Decline',exact:true}).click();
      const response = nurse.waitForResponse(r => r.url().includes('/schedule.ajax.php') && r.request().method() === 'POST');
      await nurse.locator('#btnAcceptBooking').click();
      expect((await (await response).json()).status).toBe('ok');
      expect(database('SELECT BookingStatus FROM bookings WHERE BookingID=?',[bookingId]).rows[0].BookingStatus).toBe('Approved');
    });
    await test.step('STUDENT SEES APPROVED BOOKING AFTER RELOAD', async () => {
      await student.reload();
      await expect(student.locator('#upcomingList')).toContainText('Approved');
      expect(database('SELECT BookingStatus FROM bookings WHERE BookingID=?',[bookingId]).rows[0].BookingStatus).toBe('Approved');
    });
  } finally {
    await nurseContext.close();
    await studentContext.close();
    database('DELETE FROM bookings WHERE ReasonForVisit=?',[marker]);
    database('DELETE FROM medical_professional_availability WHERE Notes=?',[marker]);
  }
});
