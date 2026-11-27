<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Formation;
use App\Models\Inscription;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'formations'       => Formation::count(),
                'formations_actif' => Formation::where('actif', true)->count(),
                'inscriptions'     => Inscription::count(),
                'en_attente'       => Inscription::where('statut', 'en_attente')->count(),
                'validees'         => Inscription::where('statut', 'validee')->count(),
            ],
            'dernieres_inscriptions' => Inscription::with('formation')
                ->latest()
                ->take(5)
                ->get()
                ->map(fn($i) => [
                    'id'         => $i->id,
                    'nom'        => "{$i->prenom} {$i->nom}",
                    'formation'  => $i->formation?->titre,
                    'statut'     => $i->statut,
                    'created_at' => $i->created_at->format('d/m/Y H:i'),
                ]),
        ]);
    }
}
