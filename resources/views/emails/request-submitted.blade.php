<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Request Submitted</title></head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <h2>Thank You for Your Request</h2>
    <p>Dear {{ $request->client->first_name }},</p>
    <p>We have received your service request <strong>{{ $request->request_id }}</strong>.</p>
    <p><strong>Service:</strong> {{ $request->service->name ?? 'N/A' }}</p>
    <p>Our team will review your request and get back to you shortly.</p>
    <p>Best regards,<br>Infinity Business Solutions</p>
</body>
</html>
