const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, fixtures, database } = require('../../helpers/workflow');

for(const scenario of ['approve','decline','reschedule accepted','reschedule declined','cancelled cannot be approved']){
  test('Booking backend lifecycle with separate role sessions: '+scenario,async({browser})=>{
    test.setTimeout(90000);
    const marker='QA transition '+randomUUID();
    const slot=database("INSERT INTO medical_professional_availability (MedProfID,AvailableDate,StartTime,EndTime,SlotDurationMinutes,AvailabilityStatus,Notes) VALUES (?,'2031-01-06','09:00:00','09:30:00',30,'Unavailable',?)",[fixtures.doctor.medProfId,marker]).id;
    const targetSlot=database("INSERT INTO medical_professional_availability (MedProfID,AvailableDate,StartTime,EndTime,SlotDurationMinutes,AvailabilityStatus,Notes) VALUES (?,'2031-01-07','10:00:00','10:30:00',30,'Available',?)",[fixtures.doctor.medProfId,marker]).id;
    const booking=database("INSERT INTO bookings (SchoolPersonID,MedProfID,AvailabilityID,BookingType,ServiceType,AppointmentDate,AppointmentStart,AppointmentEnd,ReasonForVisit,BookingStatus) VALUES (?,?,?,'Appointment','General Check-up','2031-01-06','09:00:00','09:30:00',?,?)",[fixtures.student.personId,fixtures.doctor.medProfId,slot,marker,scenario==='cancelled cannot be approved'?'Cancelled':'Pending']).id;
    const nc=await browser.newContext(),sc=await browser.newContext();
    try{
      const nurse=await nc.newPage(),student=await sc.newPage();
      await login(nurse,'nurse');await login(student,'student');
      await nurse.goto('frontend/medical_staff/schedule/schedule.php');
      await student.goto('frontend/student/dashboard/my_schedule.php');
      const form={action:'respond_booking',booking_id:String(booking),response:scenario.startsWith('reschedule')?'reschedule':scenario==='decline'?'decline':'accept',decline_reason:marker,new_date:'2031-01-07',new_start:'10:00:00'};
      const response=await nurse.request.post('backend/ajax/schedule.ajax.php',{form});
      const body=await response.json();
      if(scenario==='cancelled cannot be approved'){
        expect.soft(body.status,'Cancelled booking must not return to Approved').toBe('error');
        expect(database('SELECT BookingStatus FROM bookings WHERE BookingID=?',[booking]).rows[0].BookingStatus).toBe('Cancelled');
      }else{
        expect(body.status,JSON.stringify(body)).toBe('ok');
        if(scenario.startsWith('reschedule')){
          await student.reload();
          const response=await student.request.post('backend/ajax/schedule.ajax.php',{form:{action:'patient_respond_reschedule',booking_id:String(booking),response:scenario.endsWith('accepted')?'accept':'decline'}});
          expect((await response.json()).status).toBe('ok');
          const saved=database('SELECT AppointmentDate,RescheduleStatus FROM bookings WHERE BookingID=?',[booking]).rows[0];
          expect(saved.RescheduleStatus).toBe(scenario.endsWith('accepted')?'Accepted':'Rejected');
          expect(saved.AppointmentDate).toBe(scenario.endsWith('accepted')?'2031-01-07':'2031-01-06');
        }else expect(database('SELECT BookingStatus FROM bookings WHERE BookingID=?',[booking]).rows[0].BookingStatus).toBe(scenario==='approve'?'Approved':'Cancelled');
        await student.reload();
        expect(database('SELECT COUNT(*) AS total FROM bookings WHERE BookingID=?',[booking]).rows[0].total).toBe(1);
      }
    }finally{
      await nc.close();await sc.close();
      database('DELETE FROM bookings WHERE BookingID=?',[booking]);
      database('DELETE FROM medical_professional_availability WHERE AvailabilityID IN (?,?)',[slot,targetSlot]);
    }
  });
}
