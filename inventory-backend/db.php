<?php
// CORS setup for localhost frontend
$frontend_url = "http://localhost:3000";

header("Access-Control-Allow-Origin: $frontend_url");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Access-Control-Allow-Credentials: true"); 

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

$host = "localhost";
$user = "root";         
$pass = "";             
$dbname = "inventory_db";

$conn = mysqli_connect($host, $user, $pass, $dbname);

if(!$conn){
    die("Database connection failed: " . mysqli_connect_error());
}

session_start();
?>
