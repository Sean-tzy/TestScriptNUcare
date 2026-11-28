<?php
$src=require 'C:/laragon/www/NUcare_Health_system/database/config/db_pdo.php';
$run=bin2hex(random_bytes(5));$db='nucare_qa_'.$run;
$src->exec('CREATE DATABASE '.$db.' CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci');
$dst=new PDO('mysql:host=localhost;dbname='.$db.';charset=utf8mb4','root','',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]);
$dst->exec('SET FOREIGN_KEY_CHECKS=0');
foreach($src->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN) as $table){$ddl=$src->query('SHOW CREATE TABLE `'.$table.'`')->fetch(PDO::FETCH_NUM)[1];$ddl=preg_replace('/AUTO_INCREMENT=\d+/','AUTO_INCREMENT=1',$ddl);$dst->exec($ddl);}
foreach(['roles','modules','permissions','role_permissions','programs','attachment_document_types'] as $table){foreach($src->query('SELECT * FROM `'.$table.'`') as $row){$q=$dst->prepare('INSERT INTO `'.$table.'` (`'.implode('`,`',array_keys($row)).'`) VALUES ('.implode(',',array_fill(0,count($row),'?')).')');$q->execute(array_values($row));}}
$dst->exec("ALTER TABLE school_people MODIFY Sex ENUM('Male','Female') NULL DEFAULT NULL");
$dst->exec('SET FOREIGN_KEY_CHECKS=1');
$fixtures=['database'=>$db,'run'=>$run,'baseURL'=>'http://localhost:8097/NUcare_Health_system/'];
foreach(['admin'=>'Admin','nurse'=>'Nurse','student'=>'Student','student2'=>'Student','registration'=>'Student'] as $key=>$role){
 $school='QA-'.$run.'-'.$key;$email=$key==='registration'?'seanjhanz111@gmail.com':$key.'.'.$run.'@example.invalid';$pass='Qa!'.bin2hex(random_bytes(12));
 $q=$dst->prepare('INSERT INTO school_people (SchoolID,FirstName,LastName,Email,PersonType,Sex) VALUES (?,?,?,?,?,?)');$q->execute([$school,'QA '.ucfirst($key),'Synthetic',$email,$role==='Student'?'Student':'Staff','Male']);$sp=(int)$dst->lastInsertId();
 $fixtures[$key]=['username'=>$school,'password'=>$pass,'email'=>$email,'personId'=>$sp];
 if($key==='registration')continue;
 $q=$dst->prepare('INSERT INTO users (SchoolPersonID,PasswordHash,IsActive) VALUES (?,?,1)');$q->execute([$sp,hash('sha256',$pass)]);$uid=(int)$dst->lastInsertId();$fixtures[$key]['userId']=$uid;
 $q=$dst->prepare('INSERT INTO user_roles (UserID,RoleID) SELECT ?,RoleID FROM roles WHERE RoleName=?');$q->execute([$uid,$role]);
 if($key==='nurse'){$dst->prepare("INSERT INTO medical_professionals (UserID,Profession,Unit) VALUES (?,'Nurse','QA Clinic')")->execute([$uid]);$fixtures[$key]['medProfId']=(int)$dst->lastInsertId();}
 if($role==='Student'){$dst->prepare("INSERT INTO student_enrollments (SchoolPersonID,ProgramID,AcademicYear,Semester) VALUES (?,(SELECT MIN(ProgramID) FROM programs),'2026-2027','First')")->execute([$sp]);}
 $dst->prepare("INSERT INTO patients_info (UserID,contact_no,gender,birth_date,age,address) VALUES (?,'09000000000','Male','2000-01-01',26,'Synthetic QA address')")->execute([$uid]);
}
$runtime=__DIR__.'/../.qa-runtime/NUcare_Health_system';
@mkdir(__DIR__.'/../.qa-runtime/sessions',0777,true);
foreach(['database/config/db_pdo.php','database/config/db.php','backend/models/db_connect.php'] as $f){$p=$runtime.'/'.$f;file_put_contents($p,str_replace("'nucaredb'", "'".$db."'",file_get_contents($p)));}
@mkdir(__DIR__.'/../test-data/private',0777,true);
file_put_contents(__DIR__.'/../test-data/private/fixtures.json',json_encode($fixtures,JSON_PRETTY_PRINT));
$env="NUCARE_BASE_URL={$fixtures['baseURL']}\nNUCARE_SOURCE=".str_replace('\\','/',realpath($runtime))."\nNUCARE_ISOLATED=1\n";
foreach(['admin','nurse','student'] as $r){$env.='NUCARE_'.strtoupper($r).'_USERNAME='.$fixtures[$r]['username']."\n";$env.='NUCARE_'.strtoupper($r).'_PASSWORD='.$fixtures[$r]['password']."\n";}
file_put_contents(__DIR__.'/../.env',$env);
echo 'Isolated database '.$db.' created with synthetic fixtures only.'.PHP_EOL;
