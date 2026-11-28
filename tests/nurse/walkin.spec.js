const { test, expect } = require('@playwright/test');
const { randomUUID } = require('node:crypto');
const { login, database } = require('../../helpers/workflow');

for(const type of ['Guard','Visitor','ROMAC']){
  test('Register '+type+' walk-in without School ID through consultation UI',async({page})=>{
    test.setTimeout(90000);
    const marker='QA '+randomUUID();
    try{
      await login(page,'nurse');
      await page.goto('frontend/medical_staff/consultation/consultation.php');
      await page.locator('#consultSearchInput').fill(type);
      await page.locator('#consultSearchInput').press('Enter');
      await expect(page.locator('#walkinModal')).toBeVisible();
      await page.locator('#wk_first_name').fill(marker);
      await page.locator('#wk_last_name').fill('Synthetic');
      await page.locator('#wk_sex').selectOption('Male');
      await page.locator('#wk_person_type').selectOption(type);
      const pending=page.waitForResponse(r=>r.url().endsWith('/register_walkin.ajax.php'));
      await page.locator('#walkinSubmit').click();
      const body=await (await pending).json();
      expect(body.ok,JSON.stringify(body)).toBe(true);
      const people=database('SELECT SchoolPersonID,SchoolID,PersonType FROM school_people WHERE FirstName=?',[marker]).rows;
      expect(people).toHaveLength(1);expect(people[0].SchoolID).toBeNull();expect(people[0].PersonType).toBe(type);
      await expect.soft(page.locator('#cpcName'), 'New walk-in should automatically load into consultation').toContainText(marker);
      // Continue the independent clinical path through the supported type search.
      await page.locator('#consultSearchInput').fill(type);
      await page.locator('#consultSearchInput').press('Enter');
      await page.locator('#searchAutocomplete .ac-item').filter({hasText:marker}).click();
      await expect(page.locator('#cpcName')).toContainText(marker);
      await expect(page.locator('#consultationID')).not.toHaveValue('');
    }finally{
      const people=database('SELECT SchoolPersonID FROM school_people WHERE FirstName=?',[marker]).rows;
      for(const person of people){const visits=database('SELECT ClinicTransactionID FROM clinic_transactions WHERE SchoolPersonID=?',[person.SchoolPersonID]).rows;for(const visit of visits)database('DELETE FROM physical_examinations WHERE ClinicTransactionID=?',[visit.ClinicTransactionID]);database('DELETE FROM clinic_transactions WHERE SchoolPersonID=?',[person.SchoolPersonID]);database('DELETE FROM school_people WHERE SchoolPersonID=?',[person.SchoolPersonID]);}
    }
  });
}
