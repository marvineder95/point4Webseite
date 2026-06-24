<?php
/**
 * Point4 Studios - Email Templates
 *
 * Premium HTML email templates for contact form autoresponder.
 * Compatible with Gmail, Outlook, Apple Mail and major clients.
 *
 * Uses table-based layout with inline CSS for maximum compatibility.
 */

/**
 * Build the confirmation email for users who submitted the contact form.
 *
 * @param string $name           User's name
 * @param string $lang           Language code ('de' or 'en')
 * @param string $companyName    Company name (e.g. 'Point4 Studios GmbH')
 * @param string $companyWebsite Company website URL
 * @return array                 ['subject' => string, 'text' => string, 'html' => string]
 */
function buildConfirmationEmail($name, $lang, $companyName, $companyWebsite) {
    $isDe = $lang === 'de';

    // --- Subject ---
    $subject = $isDe
        ? "Ihre Anfrage bei {$companyName}"
        : "Your request at {$companyName}";

    // --- Plain Text Version ---
    $textBody = $isDe
        ? "Hallo {$name},\n\n"
        . "vielen Dank für Ihre Anfrage bei {$companyName}.\n\n"
        . "Wir haben Ihre Nachricht erhalten und sehen uns Ihr Anliegen persönlich an.\n\n"
        . "Sie erhalten in der Regel innerhalb von 24 Stunden eine Rückmeldung von uns — "
        . "direkt von einem Entwickler, nicht von einem Vertriebsteam.\n\n"
        . "Bis dahin wünschen wir Ihnen einen erfolgreichen Tag.\n\n"
        . "{$companyName}\n"
        . "{$companyWebsite}\n\n"
        . "—\n"
        . "Keine automatisierten Vertriebsprozesse. Klare Kommunikation. Direkter Kontakt."

        : "Hello {$name},\n\n"
        . "thank you for contacting {$companyName}.\n\n"
        . "We received your request and will review it personally.\n\n"
        . "You will usually receive a response within 24 hours — "
        . "directly from a developer, not a sales team.\n\n"
        . "Until then, we wish you a productive day.\n\n"
        . "{$companyName}\n"
        . "{$companyWebsite}\n\n"
        . "—\n"
        . "No automated sales processes. Clear communication. Direct contact.";

    // --- HTML Version ---
    $htmlBody = buildConfirmationHtml($name, $isDe, $companyName, $companyWebsite);

    return [
        'subject' => $subject,
        'text'    => $textBody,
        'html'    => $htmlBody
    ];
}

/**
 * Build the premium HTML email body.
 *
 * @param string $name           User's name
 * @param bool   $isDe           True for German, false for English
 * @param string $companyName    Company name
 * @param string $companyWebsite Company website URL
 * @return string                Complete HTML email body
 */
function buildConfirmationHtml($name, $isDe, $companyName, $companyWebsite) {
    // Content strings
    $headline       = $isDe ? 'Ihre Anfrage ist angekommen.' : 'Your request has been received.';
    $greeting       = $isDe ? "Hallo {$name}," : "Hello {$name},";
    $para1          = $isDe
        ? "vielen Dank für Ihre Anfrage bei {$companyName}."
        : "thank you for contacting {$companyName}.";
    $para2          = $isDe
        ? 'Wir haben Ihre Nachricht erhalten und sehen uns Ihr Anliegen persönlich an.'
        : 'We received your request and will review it personally.';
    $para3          = $isDe
        ? 'Sie erhalten in der Regel innerhalb von 24 Stunden eine Rückmeldung von uns — direkt von einem Entwickler, nicht von einem Vertriebsteam.'
        : 'You will usually receive a response within 24 hours — directly from a developer, not a sales team.';
    $closing        = $isDe
        ? 'Bis dahin wünschen wir Ihnen einen erfolgreichen Tag.'
        : 'Until then, we wish you a productive day.';
    $ctaLabel       = $isDe ? 'Webseite besuchen' : 'Visit Website';
    $trustLine1     = $isDe ? 'Keine automatisierten Vertriebsprozesse.' : 'No automated sales processes.';
    $trustLine2     = $isDe ? 'Klare Kommunikation. Direkter Kontakt.' : 'Clear communication. Direct contact.';
    $footerCompany  = $companyName;
    $footerUrl      = $companyWebsite;

    // Color palette (hardcoded for email client compatibility)
    $colorBg          = '#0B1120';
    $colorCardBg      = '#111827';
    $colorCardBorder  = '#1e293b';
    $colorText        = '#f1f5f9';
    $colorTextMuted   = '#94a3b8';
    $colorAccent      = '#3b82f6';
    $colorAccentCyan  = '#22d3ee';
    $colorAccentLight = '#60a5fa';

    return "<!DOCTYPE html>
<html lang=\"" . ($isDe ? 'de' : 'en') . "\">
<head>
    <meta charset=\"UTF-8\">
    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">
    <meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge\">
    <title>{$headline}</title>
    <!--[if mso]>
    <noscript>
        <xml>
            <o:OfficeDocumentSettings>
                <o:PixelsPerInch>96</o:PixelsPerInch>
            </o:OfficeDocumentSettings>
        </xml>
    </noscript>
    <![endif]-->
</head>
<body style=\"margin:0;padding:0;background-color:{$colorBg};\">
    <!-- Preview text (hidden) -->
    <div style=\"display:none;font-size:1px;color:{$colorBg};line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;\">
        {$para1} {$para2}
    </div>

    <!-- Background wrapper -->
    <table role=\"presentation\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\" style=\"background-color:{$colorBg};\">
        <tr>
            <td align=\"center\" style=\"padding:48px 16px;\">

                <!-- Main container -->
                <table role=\"presentation\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"600\" style=\"max-width:600px;width:100%;\">

                    <!-- Logo / Brand -->
                    <tr>
                        <td align=\"center\" style=\"padding-bottom:40px;\">
                            <table role=\"presentation\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\">
                                <tr>
                                    <td style=\"font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:15px;font-weight:600;color:{$colorText};letter-spacing:0.02em;\">
                                        <span style=\"color:{$colorAccent};\">Point4</span> Studios
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Card wrapper -->
                    <tr>
                        <td style=\"background-color:{$colorCardBg};border:1px solid {$colorCardBorder};border-radius:16px;padding:0;overflow:hidden;\">
                            <table role=\"presentation\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">

                                <!-- Top accent line -->
                                <tr>
                                    <td style=\"height:3px;background:linear-gradient(90deg,{$colorAccent} 0%,{$colorAccentCyan} 100%);font-size:0;line-height:0;\">
                                        &nbsp;
                                    </td>
                                </tr>

                                <!-- Content padding -->
                                <tr>
                                    <td style=\"padding:48px 40px 40px 40px;\">
                                        <table role=\"presentation\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">

                                            <!-- Headline -->
                                            <tr>
                                                <td style=\"padding-bottom:28px;\">
                                                    <h1 style=\"margin:0;font-family:'Space Grotesk','Inter','Helvetica Neue',Arial,sans-serif;font-size:26px;font-weight:600;color:{$colorText};line-height:1.3;\">
                                                        {$headline}
                                                    </h1>
                                                </td>
                                            </tr>

                                            <!-- Greeting -->
                                            <tr>
                                                <td style=\"padding-bottom:20px;\">
                                                    <p style=\"margin:0;font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:16px;font-weight:500;color:{$colorText};line-height:1.5;\">
                                                        {$greeting}
                                                    </p>
                                                </td>
                                            </tr>

                                            <!-- Body paragraphs -->
                                            <tr>
                                                <td style=\"padding-bottom:16px;\">
                                                    <p style=\"margin:0;font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:15px;color:{$colorTextMuted};line-height:1.7;\">
                                                        {$para1}
                                                    </p>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style=\"padding-bottom:16px;\">
                                                    <p style=\"margin:0;font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:15px;color:{$colorTextMuted};line-height:1.7;\">
                                                        {$para2}
                                                    </p>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td style=\"padding-bottom:24px;\">
                                                    <p style=\"margin:0;font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:15px;color:{$colorTextMuted};line-height:1.7;\">
                                                        {$para3}
                                                    </p>
                                                </td>
                                            </tr>

                                            <!-- Closing -->
                                            <tr>
                                                <td style=\"padding-bottom:36px;\">
                                                    <p style=\"margin:0;font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:15px;color:{$colorTextMuted};line-height:1.7;\">
                                                        {$closing}
                                                    </p>
                                                </td>
                                            </tr>

                                            <!-- CTA Button -->
                                            <tr>
                                                <td style=\"padding-bottom:36px;\">
                                                    <table role=\"presentation\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\">
                                                        <tr>
                                                            <td style=\"background-color:{$colorAccent};border-radius:10px;text-align:center;\">
                                                                <a href=\"{$companyWebsite}\" style=\"display:inline-block;padding:14px 32px;font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:10px;\">
                                                                    {$ctaLabel}
                                                                </a>
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </td>
                                            </tr>

                                            <!-- Divider -->
                                            <tr>
                                                <td style=\"padding-bottom:28px;\">
                                                    <table role=\"presentation\" border=\"0\" cellpadding=\"0\" cellspacing=\"0\" width=\"100%\">
                                                        <tr>
                                                            <td style=\"height:1px;background-color:{$colorCardBorder};font-size:0;line-height:0;\">
                                                                &nbsp;
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </td>
                                            </tr>

                                            <!-- Trust section -->
                                            <tr>
                                                <td>
                                                    <p style=\"margin:0 0 6px 0;font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:13px;color:{$colorAccentLight};line-height:1.6;\">
                                                        {$trustLine1}
                                                    </p>
                                                    <p style=\"margin:0;font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:13px;color:{$colorAccentLight};line-height:1.6;\">
                                                        {$trustLine2}
                                                    </p>
                                                </td>
                                            </tr>

                                        </table>
                                    </td>
                                </tr>

                            </table>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td align=\"center\" style=\"padding-top:32px;\">
                            <p style=\"margin:0 0 6px 0;font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:13px;color:{$colorTextMuted};line-height:1.5;\">
                                {$footerCompany}
                            </p>
                            <p style=\"margin:0;font-family:'Inter','Helvetica Neue',Arial,sans-serif;font-size:12px;color:#64748b;line-height:1.5;\">
                                <a href=\"{$companyWebsite}\" style=\"color:#64748b;text-decoration:none;\">{$footerUrl}</a>
                            </p>
                        </td>
                    </tr>

                </table>

            </td>
        </tr>
    </table>
</body>
</html>";
}
