<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Request Accepted</title></head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <h2>Your Request Has Been Accepted</h2>
    <p>Dear {{ $request->client->first_name }},</p>
    <p>Great news! Your service request <strong>{{ $request->request_id }}</strong> has been accepted.</p>
    <p>We will contact you soon to discuss the next steps.</p>
    <p>Best regards,<br>Infinity Business Solutions</p>
</body>
</html>
