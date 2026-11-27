<?php

namespace App\Http\Controllers;

use App\Models\Actualite;
use App\Models\Formation;
use App\Models\Galerie;
use App\Models\Partenaire;
use App\Models\Prestation;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Page d'accueil — charge les données dynamiques depuis la DB.
     */
    public function index()
    {
        return Inertia::render('Home', [
            'formations' => Formation::where('actif', true)
                ->latest()
                ->get()
                ->map(fn($f) => [
                    'id'               => $f->id,
                    'titre'            => $f->titre,
                    'categorie'        => $f->categorie,
                    'duree'            => $f->duree,
                    'prix'             => $f->prix,
                    'places_restantes' => $f->placesRestantes(),
                    'image_url'        => $f->imageUrl(),
                    'affiche_url'      => $f->afficheUrl(),
                ]),
            'actualites' => Actualite::where('actif', true)
                ->latest('date_publication')
                ->latest()
                ->take(3)
                ->get()
                ->map(fn($a) => [
                    'id'        => $a->id,
                    'titre'     => $a->titre,
                    'resume'    => $a->resume,
                    'date'      => $a->date_publication?->format('d/m/Y') ?? $a->created_at->format('d/m/Y'),
                    'image_url' => $a->imageUrl(),
                ]),
            'prestations' => Prestation::where('actif', true)
                ->latest()
                ->take(4)
                ->get()
                ->map(fn($p) => [
                    'id'          => $p->id,
                    'titre'       => $p->titre,
                    'description' => $p->description,
                    'icone'       => $p->icone ?: 'Star',
                    'image_url'   => $p->imageUrl(),
                ]),
            'partenaires' => Partenaire::where('actif', true)
                ->latest()
                ->take(6)
                ->get()
                ->map(fn($p) => [
                    'id'       => $p->id,
                    'nom'      => $p->nom,
                    'site_web' => $p->site_web,
                    'logo_url' => $p->logoUrl(),
                ]),
            'galerie' => Galerie::where('actif', true)
                ->latest()
                ->take(8)
                ->get()
                ->map(fn($g) => [
                    'id'         => $g->id,
                    'sous_titre' => $g->sous_titre,
                    'categorie'  => $g->categorie,
                    'image_url'  => $g->imageUrl(),
                ]),
        ]);
    }
}
