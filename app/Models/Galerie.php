<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Galerie extends Model
{
    protected $fillable = [
        'image', 'sous_titre', 'categorie', 'actif',
    ];

    protected $casts = [
        'actif' => 'boolean',
    ];

    public function imageUrl(): ?string
    {
        return $this->image ? asset('storage/' . $this->image) : null;
    }
}
