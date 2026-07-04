<?php

namespace App\Mail;

use App\Models\ServiceRequest;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class RequestStatusChanged extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public ServiceRequest $serviceRequest,
        public string $status,
    ) {}

    public function envelope(): Envelope
    {
        $subject = match ($this->status) {
            'accepted' => '✅ Your Request Has Been Accepted — ' . $this->serviceRequest->request_id,
            'rejected' => 'Update on Your Service Request — ' . $this->serviceRequest->request_id,
            default    => 'Update on Your Service Request — ' . $this->serviceRequest->request_id,
        };

        return new Envelope(subject: $subject);
    }

    public function content(): Content
    {
        $view = match ($this->status) {
            'accepted' => 'emails.request-accepted',
            'rejected' => 'emails.request-rejected',
            default    => 'emails.request-accepted',
        };

        return new Content(
            view: $view,
            with: ['serviceRequest' => $this->serviceRequest],
        );
    }
}
