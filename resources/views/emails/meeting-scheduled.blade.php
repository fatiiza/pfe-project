<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Meeting Scheduled</title></head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <h2>Meeting Scheduled</h2>
    <p>Dear {{ $meeting->client->first_name }},</p>
    <p>A meeting has been scheduled:</p>
    <ul>
        <li><strong>Title:</strong> {{ $meeting->title }}</li>
        <li><strong>Date:</strong> {{ $meeting->date->format('F j, Y') }}</li>
        <li><strong>Time:</strong> {{ $meeting->time }}</li>
        @if($meeting->location)<li><strong>Location:</strong> {{ $meeting->location }}</li>@endif
    </ul>
    <p>Best regards,<br>Infinity Business Solutions</p>
</body>
</html>
