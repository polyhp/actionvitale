<?php

namespace App\Mail;

use App\Models\AdminInvitation;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class AdminInvitationMail extends Mailable
{
    use Queueable, SerializesModels;

    public string $url;

    public function __construct(public AdminInvitation $invitation)
    {
        $this->url = route('admin.invitation.show', ['token' => $this->invitation->token]);
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            from: new Address(
                config('mail.from.address', 'contact@actionvitalebenin.com'),
                'ACTION VITALE'
            ),
            subject: "Invitation à rejoindre l'administration — ACTION VITALE",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.admin-invitation',
        );
    }
}
