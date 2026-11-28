const { test, expect } = require('@playwright/test');
const { login, fixtures, database } = require('../../helpers/workflow');

for(const invalid of [{name:'future birth date',birth_date:'2099-01-01',age:'26'},{name:'age above UI maximum',birth_date:'2000-01-01',age:'999'}]){
  test('Profile backend rejects '+invalid.name,async({page})=>{
    const original=database('SELECT birth_date,age FROM patients_info WHERE UserID=?',[fixtures.student2.userId]).rows[0];
    try{
      await login(page,'student2');
      await page.goto('frontend/student/dashboard/profile.php');
      const response=await page.request.post('backend/ajax/profile_info.ajax.php',{form:{contact_no:'09000000000',gender:'Male',birth_date:invalid.birth_date,age:invalid.age,family_history:'[]'}});
      const body=await response.json();
      expect.soft(body.ok,'Invalid demographic data must not persist').toBe(false);
      expect(database('SELECT birth_date,age FROM patients_info WHERE UserID=?',[fixtures.student2.userId]).rows[0]).toEqual(original);
    }finally{database('UPDATE patients_info SET birth_date=?,age=? WHERE UserID=?',[original.birth_date,original.age,fixtures.student2.userId]);}
  });
}
