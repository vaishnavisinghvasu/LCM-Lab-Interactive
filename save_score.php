<?php
// Optional: simple PHP score receiver - save to scores.json (needs writable folder, run via XAMPP/WAMP)
if($_SERVER['REQUEST_METHOD'] === 'POST'){
    $data = json_decode(file_get_contents('php://input'), true);
    if(!$data) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'invalid json']); exit; }
    $name = isset($data['name'])? $data['name'] : 'anon';
    $score = isset($data['score'])? intval($data['score']) : 0;
    $file = 'scores.json';
    $scores = file_exists($file) ? json_decode(file_get_contents($file), true) : [];
    $scores[] = ['name'=>$name,'score'=>$score,'time'=>date('c')];
    file_put_contents($file, json_encode($scores, JSON_PRETTY_PRINT));
    echo json_encode(['ok'=>true]);
} else {
    echo json_encode(['ok'=>false,'error'=>'use POST']);
}
?>
