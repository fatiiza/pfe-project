<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Update on Your Service Request</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,Helvetica,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
                    <tr>
                        <td style="background:linear-gradient(135deg,#1e3a5f 0%,#2d5a9b 100%);padding:40px;text-align:center;">
                            <h1 style="color:#ffffff;margin:0;font-size:22px;">INFINITY BUSINESS SOLUTIONS</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="background:#ef4444;padding:14px 40px;text-align:center;">
                            <p style="color:#ffffff;margin:0;font-size:14px;font-weight:600;">Update on Your Request — Ref: {{ $serviceRequest->request_id }}</p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:40px;">
                            <p style="font-size:16px;color:#374151;margin:0 0 16px;">Dear <strong>{{ $serviceRequest->client->first_name }}</strong>,</p>
                            <p style="font-size:15px;color:#6b7280;line-height:1.7;margin:0 0 24px;">We regret to inform you that after careful review, we are unable to proceed with your service request at this time.</p>
                            @if($serviceRequest->notes)
                            <p style="font-size:14px;color:#6b7280;line-height:1.7;"><strong>Reason:</strong><br>{{ $serviceRequest->notes }}</p>
                            @endif
                            <p style="font-size:15px;color:#6b7280;line-height:1.7;">We encourage you to contact us if you would like to discuss alternatives or resubmit a revised request.</p>
                            <table width="100%"><tr><td align="center">
                                <a href="{{ config('app.url') }}/contact" style="display:inline-block;background:linear-gradient(135deg,#1e3a5f,#2d5a9b);color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-size:15px;font-weight:600;">Contact Us</a>
                            </td></tr></table>
                        </td>
                    </tr>
                    <tr>
                        <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:20px 40px;">
                            <p style="font-size:12px;color:#9ca3af;margin:0;">Infinity Business Solutions — N°20 Rue 739 Taghzout 2, Inezgane, Morocco — 0600000000</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
