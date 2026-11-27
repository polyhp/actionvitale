<?php

namespace App\Mail;

use App\Models\Inscription;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class RecuInscriptionMail extends Mailable
{
    use Queueable, SerializesModels;

    public string $numeroRecu;

    public function __construct(public Inscription $inscription)
    {
        $this->inscription->loadMissing('formation');
        $this->numeroRecu = sprintf('AV-REC-%s-%04d', now()->format('Y'), $this->inscription->id);
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            from: new Address(
                config('mail.from.address', 'contact@actionvitalebenin.com'),
                'ACTION VITALE'
            ),
            subject: "Reçu d'inscription N° {$this->numeroRecu} — ACTION VITALE",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.recu-inscription',
        );
    }
}
