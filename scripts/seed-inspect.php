<?php
$p=require 'C:/laragon/www/NUcare_Health_system/database/config/db_pdo.php';
echo json_encode($p->query('SELECT RoleID,RoleName FROM roles')->fetchAll()),PHP_EOL;
foreach(['school_people','users','medical_professionals','student_enrollments','patients_info'] as $t){echo $p->query('SHOW CREATE TABLE `'.$t.'`')->fetch(PDO::FETCH_NUM)[1],PHP_EOL;}
