<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Payment Received</title></head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <h2>Payment Received</h2>
    <p>Dear {{ $payment->client->first_name }},</p>
    <p>We have received your payment of <strong>${{ number_format($payment->deposit, 2) }}</strong>.</p>
    <p><strong>Payment ID:</strong> {{ $payment->payment_id }}</p>
    @if($payment->remaining_balance > 0)
    <p>Remaining balance: ${{ number_format($payment->remaining_balance, 2) }}</p>
    @endif
    <p>Thank you for your business!</p>
    <p>Best regards,<br>Infinity Business Solutions</p>
</body>
</html>
