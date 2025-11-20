<?php
session_start();
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['username'];
    $email = $_POST['email'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $verification_code = rand(100000, 999999); // 6-digit code

    // Database connection
    $conn = new mysqli("localhost", "root", "", "test_db");
    if ($conn->connect_error) die("Connection failed: " . $conn->connect_error);

    // Check if email exists
    $check = $conn->prepare("SELECT id FROM users WHERE email=?");
    $check->bind_param("s", $email);
    $check->execute();
    $check->store_result();
    if ($check->num_rows > 0) {
        echo "Email already registered.";
        exit();
    }

    // Insert user
    $stmt = $conn->prepare("INSERT INTO users (username, email, password, verification_code) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $username, $email, $password, $verification_code);
    if ($stmt->execute()) {
        // Send verification email
        $subject = "Email Verification Code";
        $message = "Hello $username,\n\nYour verification code is: $verification_code";
        $headers = "From: no-reply@yourdomain.com";

        if (mail($email, $subject, $message, $headers)) {
            $_SESSION['email'] = $email;
            header("Location: verify.php"); // redirect to verification page
        } else {
            echo "Failed to send verification email.";
        }
    } else {
        echo "Error: " . $conn->error;
    }
}
?>
