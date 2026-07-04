<?php

namespace App\Mail;

use App\Models\ServiceRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewRequestNotification extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public ServiceRequest $serviceRequest,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: '🔔 New Service Request Received — ' . $this->serviceRequest->request_id,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.request-submitted',
            with: ['serviceRequest' => $this->serviceRequest],
        );
    }
}
