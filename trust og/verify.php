<?php session_start(); ?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Verify Email</title>
<style>
  body { font-family: Arial; display: flex; justify-content: center; align-items: center; height: 100vh; background: #f4f4f4; }
  .container { background: white; padding: 30px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); width: 400px; }
  input { width: 100%; padding: 10px; margin: 10px 0; }
  button { width: 100%; padding: 10px; background: #28a745; color: white; border: none; border-radius: 5px; cursor: pointer; }
</style>
</head>
<body>
<div class="container">
<h2>Enter Verification Code</h2>
<form method="POST" action="verify_code.php">
    <input type="text" name="code" placeholder="6-digit code" required>
    <button type="submit">Verify</button>
</form>
</div>
</body>
</html>
