<?php

namespace App\Mail;

use App\Models\ServiceRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class RequestSubmitted extends Mailable implements ShouldQueue
{
    use Queueable, SerializesModels;

    public function __construct(public ServiceRequest $request)
    {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "Service Request Received - {$this->request->request_id}",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.request-submitted',
        );
    }
}
