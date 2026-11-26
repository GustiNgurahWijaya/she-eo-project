<?php
// Izinkan akses dari frontend (CORS)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");

$host = "localhost";
$db_name = "she_eo_db";
$username = "root";
$password = ""; // Sesuaikan dengan password database Anda jika ada

try {
    $db = new PDO("mysql:host=" . $host . ";dbname=" . $db_name, $username, $password);
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $db->exec("set names utf8mb4");
} catch(PDOException $exception) {
    echo json_encode(["message" => "Koneksi database gagal: " . $exception->getMessage()]);
    exit();
}
?>