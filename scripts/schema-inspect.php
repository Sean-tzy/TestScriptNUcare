<?php
$p=require 'C:/laragon/www/NUcare_Health_system/database/config/db_pdo.php';
foreach($p->query('SHOW TABLES')->fetchAll(PDO::FETCH_COLUMN) as $t){echo $t,': ';foreach($p->query('SHOW COLUMNS FROM `'.$t.'`') as $c)echo $c['Field'].' '.$c['Type'].'; ';echo PHP_EOL;}
