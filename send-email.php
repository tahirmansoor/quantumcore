
<?php


// Show all errors while developing
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Load PHPMailer classes
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// PHPMailer source files
require 'phpmailer/src/Exception.php';
require 'phpmailer/src/PHPMailer.php';
require 'phpmailer/src/SMTP.php';

// Sanitize and validate form inputs
$name    = htmlspecialchars(trim($_POST['name'] ?? ''));
$email   = filter_var(trim($_POST['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$phone   = htmlspecialchars(trim($_POST['phone'] ?? ''));
$message = htmlspecialchars(trim($_POST['message'] ?? ''));
$publishing = htmlspecialchars(trim($_POST['publishing'] ?? ''));

// If email is invalid or missing, stop the script
if (!$email) {
    die("❌ Invalid or missing email address.");
}

// Hostinger SMTP credentials
$hostingerUser = 'support@columbiapublication.com';   // Your Hostinger email
$hostingerPass = 'Secure@dmin!@#123';                 // Your email password (update securely)

$mail = new PHPMailer(true);

try {
    // Server settings
    $mail->isSMTP();
    $mail->Host       = 'smtp.hostinger.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = $hostingerUser;
    $mail->Password   = $hostingerPass;
    $mail->SMTPSecure = 'tls';
    $mail->Port       = 587;

    // Recipients
    $mail->setFrom($hostingerUser, 'Website Contact Form');
    $mail->addAddress($hostingerUser);  // Send to your own address
    $mail->addReplyTo($email, $name);   // Reply to sender

    // Content
    $mail->isHTML(false);
    $mail->Subject = 'New Contact Form Submission';
    $mail->Body    = "Name: $name\nEmail: $email\nPhone: $phone\n\nMessage:\n$message";

    // Send the email
    $mail->send();

    // ✅ Redirect to Thank You page after success
    header("Location: https://columbiapublication.com/thank-you/");
    exit;

} catch (Exception $e) {
    // Show any error from PHPMailer
    echo "❌ Hostinger Email Error: {$mail->ErrorInfo}";
}
?>
