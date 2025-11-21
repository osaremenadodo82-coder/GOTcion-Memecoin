<?php
$conn = new mysqli("localhost", "root", "", "gotcoin");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
