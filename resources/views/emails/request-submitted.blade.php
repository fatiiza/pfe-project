<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>New Service Request</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,Helvetica,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
                    <tr>
                        <td style="background:linear-gradient(135deg,#1e3a5f 0%,#2d5a9b 100%);padding:40px;text-align:center;">
                            <h1 style="color:#ffffff;margin:0;font-size:22px;font-weight:700;">New Service Request Received</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="background:#3b82f6;padding:14px 40px;text-align:center;">
                            <p style="color:#ffffff;margin:0;font-size:14px;">🔔 A new request requires your attention</p>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:40px;">
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;">
                                <tr>
                                    <td style="padding:24px;">
                                        <p style="font-size:13px;color:#9ca3af;margin:0 0 16px;text-transform:uppercase;letter-spacing:0.5px;">Request Information</p>
                                        <table width="100%">
                                            <tr><td style="font-size:13px;color:#6b7280;padding:6px 0;">ID:</td><td style="font-size:13px;color:#111827;font-weight:600;text-align:right;">{{ $serviceRequest->request_id }}</td></tr>
                                            <tr><td style="font-size:13px;color:#6b7280;padding:6px 0;">Client:</td><td style="font-size:13px;color:#111827;font-weight:600;text-align:right;">{{ $serviceRequest->client->first_name }} {{ $serviceRequest->client->last_name }}</td></tr>
                                            <tr><td style="font-size:13px;color:#6b7280;padding:6px 0;">Email:</td><td style="font-size:13px;color:#111827;font-weight:600;text-align:right;">{{ $serviceRequest->client->email }}</td></tr>
                                            <tr><td style="font-size:13px;color:#6b7280;padding:6px 0;">Service:</td><td style="font-size:13px;color:#111827;font-weight:600;text-align:right;">{{ $serviceRequest->service->name ?? $serviceRequest->category }}</td></tr>
                                            <tr><td style="font-size:13px;color:#6b7280;padding:6px 0;">Budget:</td><td style="font-size:13px;color:#111827;font-weight:600;text-align:right;">{{ number_format($serviceRequest->budget ?? 0) }} MAD</td></tr>
                                            <tr><td style="font-size:13px;color:#6b7280;padding:6px 0;">Priority:</td><td style="font-size:13px;color:#111827;font-weight:600;text-align:right;">{{ ucfirst($serviceRequest->priority ?? 'normal') }}</td></tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>
                            <p style="font-size:14px;color:#374151;margin:24px 0;"><strong>Description:</strong><br>{{ $serviceRequest->description }}</p>
                            <table width="100%"><tr><td align="center">
                                <a href="{{ config('app.url') }}/admin/requests/{{ $serviceRequest->id }}" style="display:inline-block;background:linear-gradient(135deg,#1e3a5f,#2d5a9b);color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-size:15px;font-weight:600;">View Request in Dashboard</a>
                            </td></tr></table>
                        </td>
                    </tr>
                    <tr>
                        <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:20px 40px;">
                            <p style="font-size:12px;color:#9ca3af;margin:0;">Infinity Business Solutions — hello@infinitybs.com — 0600000000</p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
