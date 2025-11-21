<?php include "db.php"; ?>

<!DOCTYPE html>
<html>
<head>
  <title>Register</title>
  <link rel="stylesheet" href="index2.css">
</head>
<body>

<section class="section container">
  <h2>Create Account</h2>

  <form action="register.php" method="POST" class="form">
    <label>Username</label>
    <input type="text" name="username" required>

    <label>Email</label>
    <input type="email" name="email" required>

    <label>Password</label>
    <input type="password" name="password" required>

    <button type="submit" class="btn btn-primary">Register</button>
  </form>

</section>

<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $username = trim($_POST["username"]);
    $email = trim($_POST["email"]);
    $password = password_hash(trim($_POST["password"]), PASSWORD_DEFAULT);

    // CHECK IF EMAIL OR USERNAME EXISTS
    $check = $conn->prepare("SELECT id FROM users WHERE email=? OR username=?");
    $check->bind_param("ss", $email, $username);
    $check->execute();
    $check->store_result();

    if ($check->num_rows > 0) {
        echo "<p style='color:red;text-align:center;'>Email or Username already exists!</p>";
        exit;
    }

    $insert = $conn->prepare("INSERT INTO users (username, email, password) VALUES (?,?,?)");
    $insert->bind_param("sss", $username, $email, $password);

    if ($insert->execute()) {
        echo "<p style='color:green;text-align:center;'>Registration Successful!</p>";
        header("refresh:2; url=login.php");
        exit;
    }
}
?>

</body>
</html>
