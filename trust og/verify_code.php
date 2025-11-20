
<?php
session_start();
if (!isset($_SESSION['email'])) {
    header("Location: register.html");
    exit();
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $code = $_POST['code'];
    $email = $_SESSION['email'];

    $conn = new mysqli("localhost", "root", "", "test_db");
    if ($conn->connect_error) die("Connection failed: " . $conn->connect_error);

    $stmt = $conn->prepare("SELECT verification_code FROM users WHERE email=?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $stmt->bind_result($db_code);
    $stmt->fetch();

    if ($db_code == $code) {
        $update = $conn->prepare("UPDATE users SET is_verified=1 WHERE email=?");
        $update->bind_param("s", $email);
        $update->execute();
        echo "Email verified successfully! <a href='login.html'>Login</a>";
        session_destroy();
    } else {
        echo "Incorrect verification code.";
    }
}
?>
