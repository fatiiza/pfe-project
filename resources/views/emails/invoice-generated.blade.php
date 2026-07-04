<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Invoice</title></head>
<body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
    <h2>Invoice {{ $invoice->invoice_number }}</h2>
    <p>Dear {{ $invoice->client->first_name }},</p>
    <p>Please find your invoice details below:</p>
    <table style="width: 100%; border-collapse: collapse;">
        <tr><td>Subtotal:</td><td>${{ number_format($invoice->subtotal, 2) }}</td></tr>
        <tr><td>Tax:</td><td>${{ number_format($invoice->tax, 2) }}</td></tr>
        <tr><td><strong>Total:</strong></td><td><strong>${{ number_format($invoice->total, 2) }}</strong></td></tr>
    </table>
    <p>Due Date: {{ $invoice->due_at?->format('F j, Y') }}</p>
    <p>Best regards,<br>Infinity Business Solutions</p>
</body>
</html>
