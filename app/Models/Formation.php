<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Formation extends Model
{
    protected $fillable = [
        'titre', 'description', 'categorie', 'duree',
        'prix', 'image', 'affiche', 'places_max', 'actif',
    ];

    protected $casts = [
        'actif'      => 'boolean',
        'prix'       => 'decimal:2',
        'places_max' => 'integer',
    ];

    public function inscriptions(): HasMany
    {
        return $this->hasMany(Inscription::class);
    }

    /** Nombre de places restantes */
    public function placesRestantes(): int
    {
        return max(0, $this->places_max - $this->inscriptions()->whereIn('statut', ['en_attente', 'validee'])->count());
    }

    /** URL publique de l'image */
    public function imageUrl(): ?string
    {
        return $this->image ? asset('storage/' . $this->image) : null;
    }

    /** URL publique de l'affiche */
    public function afficheUrl(): ?string
    {
        return $this->affiche ? asset('storage/' . $this->affiche) : null;
    }
}
