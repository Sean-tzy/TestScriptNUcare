<?php
$pdo=require 'C:/laragon/www/NUcare_Health_system/database/config/db_pdo.php';
$cols=$pdo->query('SHOW COLUMNS FROM medicines')->fetchAll(PDO::FETCH_COLUMN);
foreach($cols as $col){if(preg_match('/name/i',$col)){$s=$pdo->prepare("SELECT COUNT(*) FROM medicines WHERE `$col` LIKE ?");$s->execute(['%04475b04-be15-462c-b5a5-6915ff150ce0%']);echo $col.': remaining='. $s->fetchColumn().PHP_EOL;}}
