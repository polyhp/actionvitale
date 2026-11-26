<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Page d'accueil — données statiques pour l'instant.
     * À enrichir avec des modèles Eloquent progressivement.
     */
    public function index()
    {
        return Inertia::render('Home');
    }
}
