<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

/**
 * AG Constructions — Lead Submission API (PHPMailer + .env)
 * Accepts POST (multipart/form-data or application/json), loads .env settings,
 * validates lead fields, and sends leads via PHPMailer (SMTP / mail()) or log.
 */

loadAutoloader();
main();

function main(): void
{
    $env = loadEnv();
    applyCorsHeaders($env['ALLOWED_ORIGINS'] ?? '*');

    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');

    $method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
    if ($method === 'OPTIONS') {
        http_response_code(204);
        exit;
    }

    if ($method !== 'POST') {
        jsonResponse(405, false, 'Method not allowed. Use POST.');
    }

    $input = readRequestInput();

    // Optional honeypot anti-spam trap (if included by a client)
    if (trim((string) ($input['website'] ?? '')) !== '') {
        jsonResponse(200, true, 'Thank you. Your inquiry has been received.');
    }

    $name = cleanSingleLine((string) ($input['name'] ?? ''));
    $email = cleanSingleLine((string) ($input['email'] ?? ''));
    $phone = cleanSingleLine((string) ($input['phone'] ?? ''));
    $service = cleanSingleLine((string) ($input['service'] ?? 'General Inquiry'));
    $message = trim((string) ($input['message'] ?? ''));

    if (mb_strlen($name) < 2 || mb_strlen($name) > 120) {
        jsonResponse(422, false, 'Please enter your full name (2–120 characters).');
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($email) > 180) {
        jsonResponse(422, false, 'Please enter a valid email address.');
    }

    if ($phone !== '') {
        $digits = preg_replace('/\D+/', '', $phone) ?? '';
        if (strlen($digits) < 7 || strlen($digits) > 16) {
            jsonResponse(422, false, 'Please enter a valid phone number.');
        }
    }

    if ($service === '') {
        $service = 'General Inquiry';
    }

    if (mb_strlen($message) < 5 || mb_strlen($message) > 5000) {
        jsonResponse(422, false, 'Please enter a project overview (5–5000 characters).');
    }

    $toEmail = trim((string) ($env['MAIL_TO_EMAIL'] ?? ''));
    if (!filter_var($toEmail, FILTER_VALIDATE_EMAIL)) {
        jsonResponse(500, false, 'Server configuration error: invalid MAIL_TO_EMAIL.');
    }

    $toName = cleanSingleLine((string) ($env['MAIL_TO_NAME'] ?? 'AG Constructions'));
    $fromEmail = trim((string) ($env['MAIL_FROM_EMAIL'] ?? $toEmail));
    if (!filter_var($fromEmail, FILTER_VALIDATE_EMAIL)) {
        $fromEmail = $toEmail;
    }
    $fromName = cleanSingleLine((string) ($env['MAIL_FROM_NAME'] ?? 'AG Constructions Website'));

    $lead = [
        'name' => $name,
        'email' => $email,
        'phone' => $phone !== '' ? $phone : 'Not provided',
        'service' => $service,
        'message' => $message,
        'submitted_at' => (new DateTimeImmutable('now', new DateTimeZone('Asia/Kolkata')))->format('d M Y, h:i A T'),
        'ip' => cleanSingleLine((string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown')),
    ];

    $subject = sprintf('New Lead (%s) — %s', $lead['service'], $lead['name']);
    $textBody = buildTextBody($lead);
    $htmlBody = buildHtmlBody($lead);

    $driver = strtolower(trim((string) ($env['MAIL_DRIVER'] ?? 'smtp')));

    try {
        if ($driver === 'log') {
            writeLeadLog($env, $toEmail, $subject, $lead);
        } else {
            sendWithPhpMailer(
                $driver,
                $env,
                $toEmail,
                $toName,
                $fromEmail,
                $fromName,
                $email,
                $name,
                $subject,
                $textBody,
                $htmlBody
            );
        }

        jsonResponse(200, true, 'Your inquiry has been sent successfully.');
    } catch (Throwable $e) {
        error_log('[AG Contact API] ' . $e->getMessage());
        jsonResponse(500, false, 'Unable to send your inquiry right now. Please try again or call us directly.');
    }
}

function loadAutoloader(): void
{
    $candidates = [
        dirname(__DIR__, 2) . '/vendor/autoload.php', // public/api/vendor/ or build/client/api/vendor/
        dirname(__DIR__, 3) . '/vendor/autoload.php', // parent of api/ (e.g. public_html/vendor/)
        dirname(__DIR__, 4) . '/vendor/autoload.php', // project root when in public/api/v1/forms/
        dirname(__DIR__, 5) . '/vendor/autoload.php', // project root when served from build/client/api/v1/forms/
        __DIR__ . '/vendor/autoload.php',
    ];

    foreach ($candidates as $autoload) {
        if (is_file($autoload) && is_readable($autoload)) {
            require_once $autoload;
            return;
        }
    }

    header('Content-Type: application/json; charset=utf-8');
    jsonResponse(500, false, 'Server configuration error: Composer autoloader not found. Run composer install.');
}

/**
 * Loads variables from the first .env file found in standard deployment locations.
 *
 * @return array<string, string>
 */
function loadEnv(): array
{
    $env = [];
    foreach ($_ENV as $k => $v) {
        if (is_string($k) && is_scalar($v)) {
            $env[$k] = (string) $v;
        }
    }

    $candidates = [
        dirname(__DIR__, 2) . '/.env', // api/.env (if placed inside api/)
        dirname(__DIR__, 3) . '/.env', // parent of api/ (e.g. public_html/.env)
        dirname(__DIR__, 4) . '/.env', // project root when in public/api/v1/forms/
        dirname(__DIR__, 5) . '/.env', // project root when served from build/client/api/v1/forms/
        __DIR__ . '/.env',
    ];

    $envPath = null;
    foreach ($candidates as $candidate) {
        if (is_file($candidate) && is_readable($candidate)) {
            $envPath = $candidate;
            break;
        }
    }

    if ($envPath === null) {
        return $env;
    }

    $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return $env;
    }

    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#')) {
            continue;
        }

        $eqPos = strpos($trimmed, '=');
        if ($eqPos === false) {
            continue;
        }

        $key = trim(substr($trimmed, 0, $eqPos));
        $val = trim(substr($trimmed, $eqPos + 1));

        if ($key === '') {
            continue;
        }

        if (
            (str_starts_with($val, '"') && str_ends_with($val, '"') && strlen($val) >= 2) ||
            (str_starts_with($val, "'") && str_ends_with($val, "'") && strlen($val) >= 2)
        ) {
            $val = substr($val, 1, -1);
        }

        if (!array_key_exists($key, $env)) {
            $env[$key] = $val;
        }
    }

    return $env;
}

function applyCorsHeaders(string $allowedOriginsRaw): void
{
    $allowed = array_values(array_filter(array_map('trim', explode(',', $allowedOriginsRaw))));
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

    if (in_array('*', $allowed, true)) {
        header('Access-Control-Allow-Origin: *');
    } elseif ($origin !== '' && in_array($origin, $allowed, true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Vary: Origin');
    }

    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
}

/**
 * @return array<string, mixed>
 */
function readRequestInput(): array
{
    $contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
    if (str_contains($contentType, 'application/json')) {
        $raw = file_get_contents('php://input');
        if ($raw !== false && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                return $decoded;
            }
        }
        return [];
    }

    return $_POST;
}

function cleanSingleLine(string $value): string
{
    return trim((string) preg_replace('/[\r\n]+/', ' ', $value));
}

function jsonResponse(int $status, bool $ok, string $message): never
{
    http_response_code($status);
    echo json_encode([
        'ok' => $ok,
        'success' => $ok,
        'status' => $ok ? 'success' : 'error',
        'message' => $message,
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

/**
 * @param array<string, string> $lead
 */
function buildTextBody(array $lead): string
{
    return implode("\r\n", [
        'NEW PROJECT INQUIRY — AG CONSTRUCTIONS',
        '=======================================',
        'Name:         ' . $lead['name'],
        'Email:        ' . $lead['email'],
        'Phone:        ' . $lead['phone'],
        'Service:      ' . $lead['service'],
        'Submitted At: ' . $lead['submitted_at'],
        'Client IP:    ' . $lead['ip'],
        '',
        'Project Overview & Timeline:',
        $lead['message'],
    ]);
}

/**
 * @param array<string, string> $lead
 */
function buildHtmlBody(array $lead): string
{
    $e = static fn(string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $messageHtml = nl2br($e($lead['message']));

    return <<<HTML
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:24px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f1c2e;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
    <tr>
      <td style="background:#0f1c2e;padding:24px 28px;border-bottom:4px solid #ffb703;">
        <div style="font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:#ffb703;">New Website Lead</div>
        <h1 style="margin:6px 0 0;font-size:22px;color:#ffffff;">AG Constructions Inquiry</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:26px 28px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="8" style="border-collapse:collapse;font-size:14px;">
          <tr><td style="width:130px;color:#64748b;font-weight:700;border-bottom:1px solid #f1f5f9;">Full Name</td><td style="color:#0f1c2e;font-weight:700;border-bottom:1px solid #f1f5f9;">{$e($lead['name'])}</td></tr>
          <tr><td style="color:#64748b;font-weight:700;border-bottom:1px solid #f1f5f9;">Email</td><td style="color:#0f1c2e;border-bottom:1px solid #f1f5f9;"><a href="mailto:{$e($lead['email'])}" style="color:#0f1c2e;">{$e($lead['email'])}</a></td></tr>
          <tr><td style="color:#64748b;font-weight:700;border-bottom:1px solid #f1f5f9;">Phone</td><td style="color:#0f1c2e;border-bottom:1px solid #f1f5f9;">{$e($lead['phone'])}</td></tr>
          <tr><td style="color:#64748b;font-weight:700;border-bottom:1px solid #f1f5f9;">Service</td><td style="color:#0f1c2e;font-weight:700;border-bottom:1px solid #f1f5f9;">{$e($lead['service'])}</td></tr>
          <tr><td style="color:#64748b;font-weight:700;">Submitted</td><td style="color:#475569;">{$e($lead['submitted_at'])}</td></tr>
        </table>
        <div style="margin-top:20px;padding:16px;background:#f8fafc;border-left:4px solid #ffb703;border-radius:8px;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:#64748b;margin-bottom:8px;">Project Overview &amp; Timeline</div>
          <div style="font-size:14px;line-height:1.6;color:#0f1c2e;">{$messageHtml}</div>
        </div>
      </td>
    </tr>
  </table>
</body>
</html>
HTML;
}

/**
 * Sends the lead email using PHPMailer via SMTP or PHP mail().
 *
 * @param array<string, string> $env
 */
function sendWithPhpMailer(
    string $driver,
    array $env,
    string $toEmail,
    string $toName,
    string $fromEmail,
    string $fromName,
    string $replyToEmail,
    string $replyToName,
    string $subject,
    string $textBody,
    string $htmlBody
): void {
    $mailer = new PHPMailer(true);
    $mailer->CharSet = PHPMailer::CHARSET_UTF8;

    if ($driver === 'mail') {
        $mailer->isMail();
    } else {
        $host = trim((string) ($env['SMTP_HOST'] ?? ''));
        $port = (int) ($env['SMTP_PORT'] ?? 587);
        $encryption = strtolower(trim((string) ($env['SMTP_ENCRYPTION'] ?? 'tls')));
        $user = (string) ($env['SMTP_USER'] ?? '');
        $pass = (string) ($env['SMTP_PASS'] ?? '');
        $timeout = max(5, (int) ($env['SMTP_TIMEOUT'] ?? 15));

        if ($host === '' || $port <= 0) {
            throw new RuntimeException('SMTP_HOST and SMTP_PORT must be configured.');
        }

        $mailer->isSMTP();
        $mailer->Host = $host;
        $mailer->Port = $port;
        $mailer->Timeout = $timeout;
        $mailer->SMTPAuth = ($user !== '' || $pass !== '');
        $mailer->Username = $user;
        $mailer->Password = $pass;

        if ($encryption === 'ssl' || $encryption === 'smtps') {
            $mailer->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;
        } elseif ($encryption === 'tls' || $encryption === 'starttls') {
            $mailer->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        } else {
            $mailer->SMTPSecure = '';
            $mailer->SMTPAutoTLS = false;
        }
    }

    $mailer->setFrom($fromEmail, $fromName);
    $mailer->addAddress($toEmail, $toName);
    $mailer->addReplyTo($replyToEmail, $replyToName);

    $mailer->isHTML(true);
    $mailer->Subject = $subject;
    $mailer->Body = $htmlBody;
    $mailer->AltBody = $textBody;

    $mailer->send();
}

/**
 * @param array<string, string> $env
 * @param array<string, string> $lead
 */
function writeLeadLog(array $env, string $toEmail, string $subject, array $lead): void
{
    $relPath = trim((string) ($env['LEAD_LOG_FILE'] ?? 'storage/leads.log'));
    $root = dirname(__DIR__, 4);
    $logFile = str_starts_with($relPath, '/') ? $relPath : $root . '/' . ltrim($relPath, '/');
    $dir = dirname($logFile);

    if (!is_dir($dir) && !mkdir($dir, 0750, true) && !is_dir($dir)) {
        throw new RuntimeException('Unable to create log directory.');
    }

    $entry = json_encode([
        'to' => $toEmail,
        'subject' => $subject,
        'lead' => $lead,
    ], JSON_UNESCAPED_UNICODE) . PHP_EOL;

    if (file_put_contents($logFile, $entry, FILE_APPEND | LOCK_EX) === false) {
        throw new RuntimeException('Unable to write lead log file.');
    }
}
