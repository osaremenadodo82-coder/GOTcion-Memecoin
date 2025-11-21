<?php
session_start();
include "db.php";
?>

<!DOCTYPE html>
<html>
<head>
  <title>Login</title>
  <link rel="stylesheet" href="index2.css">
</head>
<body>

<section class="section container">
  <h2>Login</h2>

  <form method="POST" action="login.php" class="form">
    <label>Email</label>
    <input type="email" name="email" required>

    <label>Password</label>
    <input type="password" name="password" required>

    <button type="submit" class="btn btn-primary">Login</button>
  </form>

</section>

<?php

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $email = trim($_POST["email"]);
    $password = trim($_POST["password"]);

    $stmt = $conn->prepare("SELECT id, username, password FROM users WHERE email=?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $stmt->store_result();

    if ($stmt->num_rows == 1) {
        $stmt->bind_result($id, $username, $hashedPassword);
        $stmt->fetch();

        if (password_verify($password, $hashedPassword)) {
            $_SESSION["user_id"] = $id;
            $_SESSION["username"] = $username;

            header("Location: index.php");
            exit;
        } else {
            echo "<p style='color:red;text-align:center;'>Wrong password!</p>";
        }
    } else {
        echo "<p style='color:red;text-align:center;'>Email not found!</p>";
    }
}

?>
</body>
</html>
