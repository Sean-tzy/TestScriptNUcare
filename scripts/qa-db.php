<?php
$f=json_decode(file_get_contents(__DIR__.'/../test-data/private/fixtures.json'),true);
if(!preg_match('/^nucare_qa_[a-f0-9]{10}$/',$f['database']))throw new RuntimeException('Not a QA database');
$p=require __DIR__.'/../.qa-runtime/NUcare_Health_system/database/config/db_pdo.php';
if($p->query('SELECT DATABASE()')->fetchColumn()!==$f['database'])throw new RuntimeException('Database identity mismatch');
$in=json_decode(stream_get_contents(STDIN),true);
if (($in['sql']??'')==='QA_RESET_TOKEN_CLOCK') {
 $q=$p->prepare('SELECT TokenExpiry FROM users WHERE SchoolPersonID=?');$q->execute($in['params']);
 echo json_encode(['rows'=>[['secondsRemaining'=>strtotime($q->fetchColumn())-time(),'phpTimezone'=>date_default_timezone_get()]]]);exit;
}
$q=$p->prepare($in['sql']);$q->execute($in['params']??[]);
echo json_encode(['rows'=>$q->columnCount()?$q->fetchAll():[],'affected'=>$q->rowCount(),'id'=>$p->lastInsertId()]);
