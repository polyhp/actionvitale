<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Inscription extends Model
{
    protected $fillable = [
        'formation_id', 'nom', 'prenom', 'email', 'telephone',
        'niveau_etude', 'message', 'piece_identite',
        'frais_inscription', 'paiement_statut', 'fedapay_transaction_id', 'paid_at',
        'statut',
    ];

    protected $casts = [
        'frais_inscription' => 'integer',
        'paid_at' => 'datetime',
    ];

    public function formation(): BelongsTo
    {
        return $this->belongsTo(Formation::class);
    }

    public function pieceUrl(): ?string
    {
        return $this->piece_identite ? asset('storage/' . $this->piece_identite) : null;
    }

    public function isPaid(): bool
    {
        return $this->paiement_statut === 'paye';
    }
}
