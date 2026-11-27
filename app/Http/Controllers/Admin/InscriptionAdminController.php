<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Inscription;
use Illuminate\Http\Request;
use Inertia\Inertia;

class InscriptionAdminController extends Controller
{
    public function index(Request $request)
    {
        $query = Inscription::with('formation')->latest();

        if ($request->filled('statut')) {
            $query->where('statut', $request->statut);
        }
        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('nom', 'like', "%{$request->search}%")
                  ->orWhere('prenom', 'like', "%{$request->search}%")
                  ->orWhere('email', 'like', "%{$request->search}%");
            });
        }

        return Inertia::render('Admin/Inscriptions/Index', [
            'inscriptions' => $query->paginate(20)->through(fn($i) => [
                'id'                     => $i->id,
                'nom_complet'            => "{$i->prenom} {$i->nom}",
                'email'                  => $i->email,
                'telephone'              => $i->telephone,
                'niveau'                 => $i->niveau_etude,
                'formation'              => $i->formation?->titre,
                'frais_inscription'      => $i->frais_inscription,
                'paiement_statut'        => $i->paiement_statut,
                'fedapay_transaction_id' => $i->fedapay_transaction_id,
                'statut'                 => $i->statut,
                'piece_url'              => $i->pieceUrl(),
                'created_at'             => $i->created_at->format('d/m/Y H:i'),
            ]),
            'filters' => $request->only('statut', 'search'),
        ]);
    }

    public function updateStatut(Request $request, Inscription $inscription)
    {
        $request->validate([
            'statut' => 'required|in:en_attente,validee,refusee,en_liste_attente',
        ]);

        if ($request->statut === 'validee' && ! $inscription->isPaid()) {
            return back()->with('error', 'Impossible de valider : les frais d\'inscription (15 000 FCFA) n\'ont pas encore été réglés.');
        }

        $inscription->update(['statut' => $request->statut]);
        return back()->with('success', 'Statut mis à jour.');
    }

    public function show(Inscription $inscription)
    {
        return Inertia::render('Admin/Inscriptions/Show', [
            'inscription' => [
                ...$inscription->toArray(),
                'formation'  => $inscription->formation?->titre,
                'piece_url'  => $inscription->pieceUrl(),
                'created_at' => $inscription->created_at->format('d/m/Y H:i'),
            ],
        ]);
    }
}
