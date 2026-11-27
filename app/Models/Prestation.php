<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Prestation extends Model
{
    protected $fillable = [
        'titre', 'description', 'icone', 'image', 'actif',
    ];

    protected $casts = [
        'actif' => 'boolean',
    ];

    public function imageUrl(): ?string
    {
        return $this->image ? asset('storage/' . $this->image) : null;
    }
}
