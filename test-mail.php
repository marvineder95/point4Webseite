<?php
/**
 * Quick mail diagnostics
 */
header('Content-Type: text/plain; charset=utf-8');

echo "=== PHP Mail Diagnostics ===\n\n";

echo "1. mail() function available: " . (function_exists('mail') ? 'YES' : 'NO') . "\n";

echo "2. PHP ini sendmail_path: " . ini_get('sendmail_path') . "\n";
echo "3. SMTP setting: " . ini_get('SMTP') . "\n";
echo "4. smtp_port: " . ini_get('smtp_port') . "\n\n";

// Test if sendmail binary exists
$sendmail = ini_get('sendmail_path');
if (empty($sendmail)) {
    $sendmail = '/usr/sbin/sendmail';
}
$sendmailExists = file_exists(explode(' ', $sendmail)[0]);
echo "5. sendmail binary exists: " . ($sendmailExists ? 'YES' : 'NO') . "\n\n";

// Try to send a test mail
$to = 'hello@point4studios.at';
$subject = 'Test Mail from ' . date('Y-m-d H:i:s');
$body = "This is a test mail.\nServer: " . $_SERVER['SERVER_NAME'] . "\nTime: " . date('c');
$headers = "From: test@localhost\r\n";

$result = @mail($to, $subject, $body, $headers);
echo "6. Test mail() result: " . ($result ? 'SUCCESS (but mail may still fail downstream)' : 'FAILED') . "\n\n";

// Check PHP error log for mail errors
$errorLog = ini_get('error_log');
echo "7. PHP error_log path: " . ($errorLog ?: 'not set (uses system default)') . "\n";

echo "\n=== Conclusion ===\n";
if (!$sendmailExists && empty(ini_get('SMTP'))) {
    echo "Mail will NOT work on this server. No sendmail binary and no SMTP configured.\n";
    echo "You need either:\n";
    echo "  - A real web server with sendmail/postfix\n";
    echo "  - Or PHPMailer with SMTP (Gmail, etc.)\n";
} else {
    echo "Basic mail configuration exists. Test above shows if it actually works.\n";
}
