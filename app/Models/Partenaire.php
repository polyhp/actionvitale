<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Partenaire extends Model
{
    protected $fillable = [
        'nom', 'logo', 'site_web', 'description', 'actif',
    ];

    protected $casts = [
        'actif' => 'boolean',
    ];

    public function logoUrl(): ?string
    {
        return $this->logo ? asset('storage/' . $this->logo) : null;
    }
}
