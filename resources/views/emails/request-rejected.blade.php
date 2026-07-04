<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Request Update</title></head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <h2>Request Status Update</h2>
    <p>Dear {{ $request->client->first_name }},</p>
    <p>We regret to inform you that your service request <strong>{{ $request->request_id }}</strong> could not be accepted at this time.</p>
    <p>Please feel free to contact us for more information or to submit a new request.</p>
    <p>Best regards,<br>Infinity Business Solutions</p>
</body>
</html>
