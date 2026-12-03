
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
$name = htmlspecialchars($_POST["fullname"]);
$dob = htmlspecialchars($_POST["dob"]);
$gender = htmlspecialchars($_POST["gender"]);
$email = htmlspecialchars($_POST["email"]);
$mobile = htmlspecialchars($_POST["mobile"]);
$address = htmlspecialchars($_POST["address"]);
$course = htmlspecialchars($_POST["course"]);
$qualification = htmlspecialchars($_POST["qualification"]);
} else {
header("Location: index.html");
exit();
}
?>
<!DOCTYPE html>
<html>
<head>
<title>Registration Details</title>
<meta charset="UTF-8">
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="container">
<h1>Registration Successful!</h1>
<p>Your registration details are displayed below.</p>
<h2>Student Information</h2>
<p><strong>Full Name:</strong> <?php echo $name; ?></p>
<p><strong>Date of Birth:</strong> <?php echo $dob; ?></p>
<p><strong>Gender:</strong> <?php echo $gender; ?></p>
<p><strong>Email:</strong> <?php echo $email; ?></p>
<p><strong>Mobile:</strong> <?php echo $mobile; ?></p>
<p><strong>Address:</strong> <?php echo nl2br($address); ?></p>
<p><strong>Course:</strong> <?php echo $course; ?></p>
<p><strong>Qualification:</strong> <?php echo $qualification; ?></p>
<button onclick="window.print()">Print Details</button>
<p>
<a href="index.html">Back to Registration Form</a>
</p>
</div>
</body>
</html>
