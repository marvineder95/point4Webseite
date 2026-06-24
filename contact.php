<?php
/**
 * Point4 Studios - Contact Form Handler
 * 
 * This script handles form submissions from the contact form.
 * It validates input, sanitizes data, and sends an email notification.
 * 
 * CONFIGURATION REQUIRED:
 * - Set $recipientEmail to your business email address
 * - Configure SMTP settings if your server requires authentication
 * - Test thoroughly before deploying to production
 */

// ============================================
// Configuration
// ============================================

// IMPORTANT: Replace with your actual business email address
$recipientEmail = 'hello@point4studios.at';

// Company information for email headers
$companyName = 'Point4 Studios GmbH';
$companyWebsite = 'https://point4studios.at';

// Enable/disable debug mode (set to true for testing)
// In debug mode, emails are logged to a file instead of sent
$debugMode = false;

// ============================================
// Security Headers
// ============================================

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');

// ============================================
// CORS Configuration
// ============================================

$allowedOrigins = [
    'https://point4studios.at',
    'https://www.point4studios.at',
    'http://localhost',
    'http://localhost:8000',
    'http://localhost:8888',
    'http://127.0.0.1',
    'http://127.0.0.1:8000',
    'http://127.0.0.1:8888'
];

$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';

if (in_array($origin, $allowedOrigins) || $debugMode) {
    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Methods: POST');
    header('Access-Control-Allow-Headers: Content-Type');
}

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ============================================
// Response Helper
// ============================================

function sendResponse($success, $message, $data = null) {
    $response = [
        'success' => $success,
        'message' => $message
    ];
    
    if ($data !== null) {
        $response['data'] = $data;
    }
    
    echo json_encode($response);
    exit();
}

// ============================================
// Request Validation
// ============================================

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendResponse(false, 'Invalid request method. Only POST is allowed.');
}

// Check for AJAX request (optional security check)
$isAjax = isset($_SERVER['HTTP_X_REQUESTED_WITH']) && 
          strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';

// ============================================
// Input Sanitization & Validation
// ============================================

// Get and sanitize input
$name = isset($_POST['name']) ? trim($_POST['name']) : '';
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$company = isset($_POST['company']) ? trim($_POST['company']) : '';
$message = isset($_POST['message']) ? trim($_POST['message']) : '';
$privacy = isset($_POST['privacy']) ? $_POST['privacy'] : '';
$lang = isset($_POST['lang']) ? trim($_POST['lang']) : 'de';
if ($lang !== 'de' && $lang !== 'en') {
    $lang = 'de';
}

// Honeypot field (hidden field to catch bots)
$honeypot = isset($_POST['website']) ? $_POST['website'] : '';

// Validation errors
$errors = [];

// Check honeypot
if (!empty($honeypot)) {
    // Bot detected - silently fail
    sendResponse(true, 'Message received.'); // Fake success to not tip off bots
}

// Validate name
if (empty($name)) {
    $errors[] = 'Name is required.';
} elseif (strlen($name) < 2) {
    $errors[] = 'Name must be at least 2 characters.';
} elseif (strlen($name) > 100) {
    $errors[] = 'Name must not exceed 100 characters.';
}

// Validate email
if (empty($email)) {
    $errors[] = 'Email is required.';
} elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Please enter a valid email address.';
} elseif (strlen($email) > 254) {
    $errors[] = 'Email address is too long.';
}

// Validate message
if (empty($message)) {
    $errors[] = 'Message is required.';
} elseif (strlen($message) < 10) {
    $errors[] = 'Message must be at least 10 characters.';
} elseif (strlen($message) > 5000) {
    $errors[] = 'Message must not exceed 5000 characters.';
}

// Validate privacy checkbox
if (empty($privacy)) {
    $errors[] = 'You must agree to the privacy policy.';
}

// Return errors if any
if (!empty($errors)) {
    sendResponse(false, 'Validation failed.', ['errors' => $errors]);
}

// ============================================
// Additional Sanitization
// ============================================

// Keep raw values for confirmation email (before escaping)
$nameRaw = $name;
$companyRaw = $company;

// Remove potentially harmful content
$name = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$company = htmlspecialchars($company, ENT_QUOTES, 'UTF-8');
$message = htmlspecialchars($message, ENT_QUOTES, 'UTF-8');

// Sanitize email (keep raw for mail function, but validate)
$email = filter_var($email, FILTER_SANITIZE_EMAIL);

// ============================================
// Rate Limiting (Simple implementation)
// ============================================

session_start();

$currentTime = time();
$rateLimitWindow = 300; // 5 minutes
$maxSubmissions = 3; // Max 3 submissions per window

if (!isset($_SESSION['form_submissions'])) {
    $_SESSION['form_submissions'] = [];
}

// Clean old submissions
$_SESSION['form_submissions'] = array_filter($_SESSION['form_submissions'], function($timestamp) use ($currentTime, $rateLimitWindow) {
    return ($currentTime - $timestamp) < $rateLimitWindow;
});

// Check rate limit
if (count($_SESSION['form_submissions']) >= $maxSubmissions) {
    sendResponse(false, 'Too many submissions. Please try again later.');
}

// Record this submission
$_SESSION['form_submissions'][] = $currentTime;

// ============================================
// Email Construction
// ============================================

// Build email subject
$subject = "Neue Kontaktanfrage von $name - Point4 Studios";

// Build email body
$emailBody = "Neue Kontaktanfrage über die Website\n";
$emailBody .= "========================================\n\n";
$emailBody .= "Name: $name\n";
$emailBody .= "E-Mail: $email\n";
$emailBody .= "Unternehmen: " . (empty($company) ? 'Nicht angegeben' : $company) . "\n";
$emailBody .= "Zeitpunkt: " . date('d.m.Y H:i:s') . "\n";
$emailBody .= "IP-Adresse: " . $_SERVER['REMOTE_ADDR'] . "\n\n";
$emailBody .= "Nachricht:\n";
$emailBody .= "----------------------------------------\n";
$emailBody .= $message . "\n";
$emailBody .= "----------------------------------------\n\n";
$emailBody .= "Diese Nachricht wurde über das Kontaktformular auf $companyWebsite gesendet.\n";

// Build HTML email body
$emailBodyHtml = "<!DOCTYPE html>
<html>
<head>
    <meta charset=\"UTF-8\">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #0a0f1a; color: white; padding: 20px; text-align: center; }
        .content { background: #f9f9f9; padding: 20px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #666; }
        .message-box { background: white; padding: 15px; border-left: 4px solid #3b82f6; }
        .footer { text-align: center; padding: 20px; color: #999; font-size: 12px; }
    </style>
</head>
<body>
    <div class=\"container\">
        <div class=\"header\">
            <h2>Neue Kontaktanfrage</h2>
        </div>
        <div class=\"content\">
            <div class=\"field\">
                <span class=\"label\">Name:</span> " . htmlspecialchars($name) . "
            </div>
            <div class=\"field\">
                <span class=\"label\">E-Mail:</span> " . htmlspecialchars($email) . "
            </div>
            <div class=\"field\">
                <span class=\"label\">Unternehmen:</span> " . (empty($company) ? 'Nicht angegeben' : htmlspecialchars($company)) . "
            </div>
            <div class=\"field\">
                <span class=\"label\">Zeitpunkt:</span> " . date('d.m.Y H:i:s') . "
            </div>
            <div class=\"field\">
                <span class=\"label\">Nachricht:</span>
                <div class=\"message-box\">" . nl2br(htmlspecialchars($message)) . "</div>
            </div>
        </div>
        <div class=\"footer\">
            Gesendet über $companyWebsite
        </div>
    </div>
</body>
</html>";

// ============================================
// Email Headers
// ============================================

// Generate boundary for multipart email
$boundary = md5(time());

// Build headers
$headers = "From: $companyName <$recipientEmail>\r\n";
$headers .= "Reply-To: $name <$email>\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: multipart/alternative; boundary=\"$boundary\"\r\n";
$headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";
$headers .= "X-Originating-IP: " . $_SERVER['REMOTE_ADDR'] . "\r\n";

// Build multipart message
$multipartMessage = "--$boundary\r\n";
$multipartMessage .= "Content-Type: text/plain; charset=UTF-8\r\n";
$multipartMessage .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
$multipartMessage .= $emailBody . "\r\n\r\n";
$multipartMessage .= "--$boundary\r\n";
$multipartMessage .= "Content-Type: text/html; charset=UTF-8\r\n";
$multipartMessage .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
$multipartMessage .= $emailBodyHtml . "\r\n\r\n";
$multipartMessage .= "--$boundary--";

// ============================================
// Send Email
// ============================================

// In debug mode, just log and return success
if ($debugMode) {
    error_log("Contact form submission: " . json_encode([
        'name' => $name,
        'email' => $email,
        'company' => $company,
        'message' => substr($message, 0, 100) . '...'
    ]));
    
    sendResponse(true, 'Message sent successfully. (Debug mode - email not actually sent)');
}

// Attempt to send email
$mailSent = mail($recipientEmail, $subject, $multipartMessage, $headers);

if ($mailSent) {
    // Send premium HTML confirmation email to user
    sendConfirmationEmail($email, $nameRaw, $lang, $companyName, $companyWebsite, $recipientEmail);

    sendResponse(true, 'Message sent successfully.');
} else {
    // Log the error
    error_log("Failed to send contact form email. Recipient: $recipientEmail, From: $email");

    sendResponse(false, 'Failed to send message. Please try again later or contact us directly.');
}

// ============================================
// Confirmation Email Function
// ============================================

require_once 'email-templates.php';

function sendConfirmationEmail($userEmail, $userName, $lang, $companyName, $companyWebsite, $recipientEmail) {
    $emailData = buildConfirmationEmail($userName, $lang, $companyName, $companyWebsite);

    $subject  = $emailData['subject'];
    $textBody = $emailData['text'];
    $htmlBody = $emailData['html'];

    // Build multipart email
    $boundary = md5(time() . 'confirm');

    $headers = "From: {$companyName} <{$recipientEmail}>\r\n";
    $headers .= "Reply-To: {$recipientEmail}\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/alternative; boundary=\"{$boundary}\"\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion() . "\r\n";

    $multipartMessage = "--{$boundary}\r\n";
    $multipartMessage .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $multipartMessage .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
    $multipartMessage .= $textBody . "\r\n\r\n";
    $multipartMessage .= "--{$boundary}\r\n";
    $multipartMessage .= "Content-Type: text/html; charset=UTF-8\r\n";
    $multipartMessage .= "Content-Transfer-Encoding: 7bit\r\n\r\n";
    $multipartMessage .= $htmlBody . "\r\n\r\n";
    $multipartMessage .= "--{$boundary}--";

    @mail($userEmail, $subject, $multipartMessage, $headers);
}

?>
