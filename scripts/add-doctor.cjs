const fs=require('fs');const {randomBytes}=require('crypto');const {database,fixtures}=require('../helpers/workflow');
if(!fixtures.doctor){
const username='QA-'+fixtures.run+'-doctor',password='Qa!'+randomBytes(12).toString('hex');
const personId=Number(database("INSERT INTO school_people (SchoolID,FirstName,LastName,Email,PersonType,Sex) VALUES (?,'QA Doctor','Synthetic',?,'Staff','Male')",[username,'doctor.'+fixtures.run+'@example.invalid']).id);
const userId=Number(database('INSERT INTO users (SchoolPersonID,PasswordHash,IsActive) VALUES (?,SHA2(?,256),1)',[personId,password]).id);
database("INSERT INTO user_roles (UserID,RoleID) SELECT ?,RoleID FROM roles WHERE RoleName='Doctor'",[userId]);
const medProfId=Number(database("INSERT INTO medical_professionals (UserID,Profession,Unit) VALUES (?,'Doctor','QA Clinic')",[userId]).id);
fixtures.doctor={username,password,personId,userId,medProfId};fs.writeFileSync('test-data/private/fixtures.json',JSON.stringify(fixtures,null,2));
}
let file='tests/end-to-end/booking-lifecycle.spec.js';let source=fs.readFileSync(file,'utf8').replaceAll('fixtures.nurse.medProfId','fixtures.doctor.medProfId').replace("label:'General Consultation'","label:'General Check-up'");fs.writeFileSync(file,source);
console.log('Synthetic doctor fixture ready; booking test now follows supported provider rules.');
