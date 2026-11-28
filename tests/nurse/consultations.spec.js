const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, fixtures, database } = require('../../helpers/workflow');

test('Nurse finds a patient, records vitals, completes consultation and verifies persistence', async ({ page, browser }) => {
  test.setTimeout(120000);
  const marker = 'QA consultation ' + randomUUID();
  let transactionId;
  const medicineId = database('INSERT INTO medicines (MedicineName,GenericName,MedicineType,Dosage,Unit) VALUES (?,?,?,?,?)',[marker,'Synthetic','Analgesic / Pain Reliever','500mg','Tablet']).id;
  const inventoryId = database("INSERT INTO medicine_inventory (MedicineID,BatchNumber,Quantity,ExpiryDate,DateReceived,Status) VALUES (?,?,10,'2035-01-01',CURDATE(),'Available')",[medicineId,marker]).id;
  try {
  await test.step('NURSE LOGIN AND OPEN CONSULTATION', async () => {
    await login(page, 'nurse');
    await page.getByRole('link', { name: 'Consultation', exact: true }).click();
    await expect(page.locator('#consultSearchInput')).toBeVisible();
  });
  await test.step('SEARCH THE EXACT SYNTHETIC PATIENT', async () => {
    await page.locator('#consultSearchInput').fill(fixtures.student2.username);
    const creation = page.waitForResponse(r => r.url().endsWith('/create_transaction.ajax.php'));
    await page.locator('#consultSearchInput').press('Enter');
    await expect(page.locator('#cpcID')).toHaveText(fixtures.student2.username);
    if ((await (await creation).json()).historyCount > 0) {
      await page.getByRole('button', { name: /New Transaction|Next Transaction|Start New/i }).click();
    }
    await expect(page.locator('#consultationID')).not.toHaveValue('');
    const peId=await page.locator('#consultationID').inputValue();
    transactionId=database('SELECT ClinicTransactionID FROM physical_examinations WHERE PhysicalExamID=?',[peId]).rows[0].ClinicTransactionID;
  });
  await test.step('ENTER FINDINGS AND CHECK BMI', async () => {
    await page.locator('#consultService').selectOption('General Consultation');
    await page.locator('#consultConcern').fill(marker);
    await page.locator('#consultBP').fill('120/80');
    await page.locator('#consultTemp').fill('36.6');
    await page.locator('#consultPulse').fill('75');
    await page.locator('#consultWeight').fill('60');
    await page.locator('#consultHeight').fill('165');
    await expect(page.locator('#section-vitals #bmiValue')).toHaveText('22.0');
    await page.locator('#consultNotes').fill('Synthetic test only. Findings recorded for automated QA.');
    await page.locator('#consultStatus').selectOption('Completed');
  });
  await test.step('SELECT MEDICINE AND DISPENSE THREE UNITS', async () => {
    await page.getByRole('button',{name:/Add Medicine/}).click();
    await page.locator('#medsList input[placeholder="Search medicine name or generic..."]').fill(marker);
    await page.locator('.med-autocomplete li').filter({hasText:marker}).click();
    await page.locator('#medsList input[name="med_qty[]"]').fill('3');
    await page.locator('#medsList input[name="med_instructions[]"]').fill('Synthetic QA instruction');
  });
  await test.step('SAVE AND VERIFY DATABASE', async () => {
    const responsePromise = page.waitForResponse(r => r.url().endsWith('/save_consultation.ajax.php'));
    await page.locator('#btnSaveConsult').click();
    const response = await responsePromise;
    const body = await response.json();
    expect(body.ok, JSON.stringify(body)).toBeTruthy();
    const rows = database('SELECT ct.ConsultationStatus,pe.Weight,pe.Height,pe.BloodPressure FROM clinic_transactions ct JOIN physical_examinations pe ON pe.ClinicTransactionID=ct.ClinicTransactionID WHERE ct.Complaint=?', [marker]).rows;
    expect(rows).toHaveLength(1);
    expect(rows[0].ConsultationStatus).toBe('Completed');
    expect(Number(rows[0].Weight)).toBe(60);
    expect(Number(rows[0].Height)).toBe(165);
    expect(rows[0].BloodPressure).toBe('120/80');
    expect(Number(database('SELECT Quantity FROM medicine_inventory WHERE InventoryID=?',[inventoryId]).rows[0].Quantity)).toBe(7);
    expect(Number(database('SELECT SUM(QuantityDispensed) AS total FROM medicine_dispensing WHERE InventoryID=?',[inventoryId]).rows[0].total)).toBe(3);
    await page.reload();
    expect(database('SELECT COUNT(*) AS total FROM clinic_transactions WHERE Complaint=?', [marker]).rows[0].total).toBe(1);
  });
  await test.step('STUDENT SEES THE COMPLETED VISIT IN THEIR OWN HISTORY', async () => {
    const studentContext=await browser.newContext();
    try {
      const student=await studentContext.newPage();
      await login(student,'student2');
      await student.goto('frontend/student/dashboard/my_records.php');
      const visit=student.locator('.record-row').filter({hasText:marker});
      await expect(visit).toHaveCount(1);
      await expect(visit).toContainText('Completed');
    } finally { await studentContext.close(); }
  });
  await test.step('NURSE REPORT INCLUDES THE EXACT SAVED VISIT', async () => {
    await page.goto('frontend/medical_staff/reports/reports.php');
    await expect(page.locator('#printBtn')).toBeEnabled();
    await page.locator('#searchInput').fill(marker);
    const pending=page.waitForResponse(r=>r.url().endsWith('/medical_staff_reports.ajax.php'));
    await page.locator('#searchBtn').click();
    expect((await (await pending).json()).pagination.totalRows).toBe(1);
  });
  } finally {
    database('DELETE FROM medicine_dispensing WHERE InventoryID=?',[inventoryId]);
    database('DELETE FROM medicine_inventory_logs WHERE InventoryID=?',[inventoryId]);
    database('DELETE FROM medicine_inventory WHERE InventoryID=?',[inventoryId]);
    database('DELETE FROM medicines WHERE MedicineID=?',[medicineId]);
    const visits=transactionId ? [{ClinicTransactionID:transactionId}] : database('SELECT ClinicTransactionID FROM clinic_transactions WHERE Complaint=?',[marker]).rows;
    for(const visit of visits){database('DELETE FROM physical_examinations WHERE ClinicTransactionID=?',[visit.ClinicTransactionID]);database('DELETE FROM clinic_transactions WHERE ClinicTransactionID=?',[visit.ClinicTransactionID]);}
  }
});
