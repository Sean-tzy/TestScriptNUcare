const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { login, fixtures, database } = require('../../helpers/workflow');

for (const service of ['Physical Examination', 'Dental', 'Wound Care', 'Sent Home', 'Medical Certificate']) {
  test('Clinical service UI and persistence: ' + service, async ({ page }) => {
    test.setTimeout(120000);
    const marker='QA '+service+' '+randomUUID();
    let consultationId, transactionId;
    try {
      await login(page,'nurse');
      await page.goto('frontend/medical_staff/consultation/consultation.php');
      await page.locator('#consultSearchInput').fill(fixtures.student2.username);
      let pending=page.waitForResponse(r=>r.url().endsWith('/create_transaction.ajax.php'));
      await page.locator('#consultSearchInput').press('Enter');
      let created=await (await pending).json();
      if(created.historyCount>0){
        pending=page.waitForResponse(r=>r.url().endsWith('/create_transaction.ajax.php'));
        await page.getByRole('button',{name:/New Transaction/}).click();
        created=await (await pending).json();
      }
      expect(created.ok).toBe(true);
      consultationId=created.consultation_id;transactionId=created.transaction_number;
      await page.locator('#consultService').selectOption(service);
      await page.locator('#consultConcern').fill(marker);
      await page.locator('#consultNotes').fill('Synthetic clinical service QA');
      await page.locator('#consultStatus').selectOption('Completed');
      if(service==='Physical Examination') {
        await page.locator('#peHeight').fill('170');
        await page.locator('#peWeight').fill('65');
        await page.locator('#peBP').fill('120/80');
        await page.locator('#pePulse').fill('72');
        await page.locator('#peTemp').fill('36.7');
        for(const field of ['examEars','examEyesPupil','examHeart','examNose','examThorax','examAbdomen','examLungs','examSkin','examExtremities','examDeformities']) {
          const normal=await page.locator('#'+field+' option').evaluateAll(options=>options.find(o=>o.value.toLowerCase().includes('normal'))?.value);
          if(normal) await page.locator('#'+field).selectOption(normal);
        }
        await page.locator('.clearance-option[data-value="Fit"]').click();
      } else if(service!=='Medical Certificate') {
        await page.locator('#consultBP').fill('120/80');
        await page.locator('#consultTemp').fill('36.6');
        await page.locator('#consultPulse').fill('75');
        await page.locator('#consultWeight').fill('60');
        await page.locator('#consultHeight').fill('165');
      }
      if(service==='Medical Certificate') {
        await page.locator('#btnSaveConsult').click();
        await expect(page.locator('#consultRequirementsList')).toContainText('Attach');
        await page.locator('#consultRequirementsModal button').filter({hasText:/Got it|OK|Close|Understood/i}).click();
        const pdf=await page.request.post('backend/print-output/medical_staff_report_output.php',{form:{payload:JSON.stringify({report_type:'consultation_report',date_range:'this_month'})}});
        expect(pdf.headers()['content-type']).toContain('application/pdf');
        await page.locator('#consultAttachmentFile').setInputFiles({name:'qa-certificate.pdf',mimeType:'application/pdf',buffer:await pdf.body()});
        await page.locator('#attachmentCategory').selectOption('Medical Certificate');
      }
      pending=page.waitForResponse(r=>r.url().endsWith('/save_consultation.ajax.php'));
      await page.locator('#btnSaveConsult').click();
      const saved=await (await pending).json();
      expect(saved.ok,JSON.stringify(saved)).toBe(true);
      const visit=database('SELECT ServiceType,ConsultationStatus FROM clinic_transactions WHERE ClinicTransactionID=?',[transactionId]).rows[0];
      expect(visit.ServiceType).toBe(service);expect(visit.ConsultationStatus).toBe('Completed');
      if(service==='Physical Examination') {
        const pe=database('SELECT Height,Weight,CardioClearance,Ears FROM physical_examinations WHERE PhysicalExamID=?',[consultationId]).rows[0];
        expect(Number(pe.Height)).toBe(170);expect(Number(pe.Weight)).toBe(65);expect(pe.CardioClearance).toBe('Fit');expect(pe.Ears).toBe('Normal');
      }
      if(service==='Dental') expect(database('SELECT DentalTransactionID FROM dental_transactions WHERE ClinicTransactionID=?',[transactionId]).rows).toHaveLength(1);
      if(service==='Medical Certificate') expect(database('SELECT MedicalCertificateID FROM medical_certificates WHERE ClinicTransactionID=?',[transactionId]).rows).toHaveLength(1);
    } finally {
      if(transactionId) {
        const files=database('SELECT FilePath FROM consultation_attachments WHERE ClinicTransactionID=?',[transactionId]).rows;
        for(const table of ['medical_certificates','dental_transactions','consultation_attachments','physical_examinations']) database('DELETE FROM '+table+' WHERE ClinicTransactionID=?',[transactionId]);
        database('DELETE FROM clinic_transactions WHERE ClinicTransactionID=?',[transactionId]);
        const root=path.resolve('.qa-runtime/NUcare_Health_system/uploads/consultations');
        for(const file of files){const target=path.resolve('.qa-runtime/NUcare_Health_system',file.FilePath);if(!target.startsWith(root+path.sep))throw new Error('Unsafe upload cleanup path');if(fs.existsSync(target))fs.unlinkSync(target);}
      }
    }
  });
}
