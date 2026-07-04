<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Request Has Been Accepted</title>
</head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,Helvetica,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:40px 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
                    <!-- Header -->
                    <tr>
                        <td style="background:linear-gradient(135deg,#1e3a5f 0%,#2d5a9b 100%);padding:40px 40px;text-align:center;">
                            <h1 style="color:#ffffff;margin:0;font-size:24px;font-weight:700;letter-spacing:1px;">INFINITY BUSINESS SOLUTIONS</h1>
                            <p style="color:rgba(255,255,255,0.8);margin:8px 0 0;font-size:13px;">Business Consulting & Digital Solutions</p>
                        </td>
                    </tr>
                    <!-- Status Banner -->
                    <tr>
                        <td style="background:#10b981;padding:16px 40px;text-align:center;">
                            <p style="color:#ffffff;margin:0;font-size:15px;font-weight:600;">✅ Your Request Has Been Accepted!</p>
                        </td>
                    </tr>
                    <!-- Body -->
                    <tr>
                        <td style="padding:40px;">
                            <p style="font-size:16px;color:#374151;margin:0 0 16px;">Dear <strong>{{ $serviceRequest->client->first_name }}</strong>,</p>
                            <p style="font-size:15px;color:#6b7280;line-height:1.7;margin:0 0 24px;">We are pleased to inform you that your service request has been <strong style="color:#10b981;">accepted</strong> by our team. We will be in touch very soon to discuss the next steps.</p>

                            <!-- Request Details Box -->
                            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border-radius:8px;border:1px solid #e2e8f0;margin:0 0 24px;">
                                <tr>
                                    <td style="padding:20px 24px;">
                                        <p style="font-size:13px;color:#9ca3af;margin:0 0 12px;text-transform:uppercase;letter-spacing:0.5px;">Request Details</p>
                                        <table width="100%">
                                            <tr>
                                                <td style="font-size:13px;color:#6b7280;padding:4px 0;">Request ID:</td>
                                                <td style="font-size:13px;color:#111827;font-weight:600;text-align:right;">{{ $serviceRequest->request_id }}</td>
                                            </tr>
                                            <tr>
                                                <td style="font-size:13px;color:#6b7280;padding:4px 0;">Service:</td>
                                                <td style="font-size:13px;color:#111827;font-weight:600;text-align:right;">{{ $serviceRequest->service->name ?? $serviceRequest->category }}</td>
                                            </tr>
                                            <tr>
                                                <td style="font-size:13px;color:#6b7280;padding:4px 0;">Date Accepted:</td>
                                                <td style="font-size:13px;color:#111827;font-weight:600;text-align:right;">{{ now()->format('d M Y') }}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                            </table>

                            @if($serviceRequest->notes)
                            <p style="font-size:14px;color:#6b7280;line-height:1.7;margin:0 0 24px;"><strong>Note from our team:</strong><br>{{ $serviceRequest->notes }}</p>
                            @endif

                            <p style="font-size:15px;color:#6b7280;line-height:1.7;margin:0 0 24px;">If you have any questions, please don't hesitate to reach out to us.</p>

                            <!-- CTA Button -->
                            <table width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td align="center">
                                        <a href="{{ config('app.url') }}" style="display:inline-block;background:linear-gradient(135deg,#1e3a5f,#2d5a9b);color:#ffffff;text-decoration:none;padding:14px 32px;border-radius:8px;font-size:15px;font-weight:600;">Visit Our Website</a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <!-- Footer -->
                    <tr>
                        <td style="background:#f8fafc;border-top:1px solid #e2e8f0;padding:24px 40px;">
                            <table width="100%">
                                <tr>
                                    <td>
                                        <p style="font-size:13px;color:#9ca3af;margin:0 0 4px;"><strong style="color:#374151;">Infinity Business Solutions</strong></p>
                                        <p style="font-size:12px;color:#9ca3af;margin:0 0 2px;">N°20 Rue 739 Taghzout 2, Tarrast, Inezgane, Morocco</p>
                                        <p style="font-size:12px;color:#9ca3af;margin:0 0 2px;">📞 0600000000 | ✉️ hello@infinitybs.com</p>
                                        <p style="font-size:11px;color:#d1d5db;margin:12px 0 0;">ICE: 003460416000041 | IF: 65926629 | RC: INZEGANE 30891</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
