<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Actualite extends Model
{
    protected $fillable = [
        'titre', 'resume', 'contenu', 'image', 'date_publication', 'actif',
    ];

    protected $casts = [
        'actif'            => 'boolean',
        'date_publication' => 'date',
    ];

    public function imageUrl(): ?string
    {
        return $this->image ? asset('storage/' . $this->image) : null;
    }
}
