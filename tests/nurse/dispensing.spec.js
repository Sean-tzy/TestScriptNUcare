const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, fixtures, database } = require('../../helpers/workflow');

for (const scenario of ['normal deduction', 'insufficient stock rollback', 'expired stock rejection', 'completed visit replay']) {
  test('Medicine dispensing: ' + scenario, async ({page}) => {
    test.setTimeout(90000);
    const marker='QA dispensing '+randomUUID();
    const medicineId=database('INSERT INTO medicines (MedicineName,GenericName,MedicineType,Dosage,Unit) VALUES (?,?,?,?,?)',[marker,'Synthetic','Analgesic / Pain Reliever','500mg','Tablet']).id;
    const inventoryId=database("INSERT INTO medicine_inventory (MedicineID,BatchNumber,Quantity,ExpiryDate,DateReceived,Status) VALUES (?,?,10,?,CURDATE(),'Available')",[medicineId,marker,scenario==='expired stock rejection'?'2000-01-01':'2035-01-01']).id;
    let transactionId;
    try {
      await login(page,'nurse');
      await page.goto('frontend/medical_staff/consultation/consultation.php');
      const created=await page.request.post('backend/ajax/consultation/create_transaction.ajax.php',{form:{school_person_id:String(fixtures.student2.personId),mode:'next'}});
      const creation=await created.json();
      expect(creation.ok).toBeTruthy();
      transactionId=creation.transaction_number;
      const form={consultation_id:String(creation.consultation_id),service_type:'General Consultation',complaint:marker,consultation_status:'Completed',blood_pressure:'120/80',weight:'60',height:'165','med_inventory_id[]':String(inventoryId),'med_qty[]':scenario==='insufficient stock rollback'?'11':'3','med_instructions[]':'Synthetic QA only'};
      const response=await page.request.post('backend/ajax/consultation/save_consultation.ajax.php',{form});
      const body=await response.json();
      if(scenario==='insufficient stock rollback'||scenario==='expired stock rejection') {
        expect.soft(body.ok,JSON.stringify(body)).toBe(false);
        expect(Number(database('SELECT Quantity FROM medicine_inventory WHERE InventoryID=?',[inventoryId]).rows[0].Quantity)).toBe(10);
        expect(database('SELECT DispensingID FROM medicine_dispensing WHERE InventoryID=?',[inventoryId]).rows).toHaveLength(0);
        expect(database('SELECT ConsultationStatus FROM clinic_transactions WHERE ClinicTransactionID=?',[transactionId]).rows[0].ConsultationStatus).toBe('Waiting');
      } else {
        expect(body.ok,JSON.stringify(body)).toBe(true);
        expect(Number(database('SELECT Quantity FROM medicine_inventory WHERE InventoryID=?',[inventoryId]).rows[0].Quantity)).toBe(7);
        expect(Number(database('SELECT SUM(QuantityDispensed) AS total FROM medicine_dispensing WHERE InventoryID=?',[inventoryId]).rows[0].total)).toBe(3);
        if(scenario==='completed visit replay') {
          const replay=await page.request.post('backend/ajax/consultation/save_consultation.ajax.php',{form});
          expect.soft((await replay.json()).ok,'Completed, read-only visit must reject another dispensing save').toBe(false);
          expect(Number(database('SELECT Quantity FROM medicine_inventory WHERE InventoryID=?',[inventoryId]).rows[0].Quantity)).toBe(7);
        }
      }
    } finally {
      database('DELETE FROM medicine_dispensing WHERE InventoryID=?',[inventoryId]);
      database('DELETE FROM medicine_inventory_logs WHERE InventoryID=?',[inventoryId]);
      database('DELETE FROM medicine_inventory WHERE InventoryID=?',[inventoryId]);
      database('DELETE FROM medicines WHERE MedicineID=?',[medicineId]);
      if(transactionId){database('DELETE FROM physical_examinations WHERE ClinicTransactionID=?',[transactionId]);database('DELETE FROM clinic_transactions WHERE ClinicTransactionID=?',[transactionId]);}
    }
  });
}
