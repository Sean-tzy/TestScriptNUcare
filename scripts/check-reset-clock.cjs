const {database,fixtures}=require('../helpers/workflow');
console.log(JSON.stringify(database('QA_RESET_TOKEN_CLOCK',[fixtures.registration.personId]).rows));
