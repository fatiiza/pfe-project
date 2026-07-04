<?php

namespace App\Services;

use App\Mail\InvoiceGenerated;
use App\Mail\MeetingScheduled;
use App\Mail\PaymentReceived;
use App\Mail\RequestAccepted;
use App\Mail\RequestRejected;
use App\Mail\RequestSubmitted;
use App\Models\Invoice;
use App\Models\Meeting;
use App\Models\Payment;
use App\Models\ServiceRequest;
use Illuminate\Support\Facades\Mail;

class EmailService
{
    public function sendRequestSubmitted(ServiceRequest $request): void
    {
        if ($request->client?->email) {
            Mail::to($request->client->email)->queue(new RequestSubmitted($request));
        }
    }

    public function sendRequestAccepted(ServiceRequest $request): void
    {
        if ($request->client?->email) {
            Mail::to($request->client->email)->queue(new RequestAccepted($request));
        }
    }

    public function sendRequestRejected(ServiceRequest $request): void
    {
        if ($request->client?->email) {
            Mail::to($request->client->email)->queue(new RequestRejected($request));
        }
    }

    public function sendMeetingScheduled(Meeting $meeting): void
    {
        if ($meeting->client?->email) {
            Mail::to($meeting->client->email)->queue(new MeetingScheduled($meeting));
        }
    }

    public function sendInvoiceGenerated(Invoice $invoice): void
    {
        if ($invoice->client?->email) {
            Mail::to($invoice->client->email)->queue(new InvoiceGenerated($invoice));
        }
    }

    public function sendPaymentReceived(Payment $payment): void
    {
        if ($payment->client?->email) {
            Mail::to($payment->client->email)->queue(new PaymentReceived($payment));
        }
    }
}
