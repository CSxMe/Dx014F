<?php

header("Content-Type: application/json; charset=UTF-8");

$response = [
    "success" => true,
    "message" => "PHP backend is working!",
    "data" => [
        "name" => "JAk",
        "role" => "lovecats"
    ]
];

echo json_encode($response);

exit;

?>