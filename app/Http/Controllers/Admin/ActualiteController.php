<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Actualite;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ActualiteController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Actualites/Index', [
            'actualites' => Actualite::latest()->get()->map(fn($a) => [
                'id'               => $a->id,
                'titre'            => $a->titre,
                'resume'           => $a->resume,
                'contenu'          => $a->contenu,
                'date_publication' => $a->date_publication?->format('Y-m-d'),
                'date_label'       => $a->date_publication?->format('d/m/Y') ?? $a->created_at->format('d/m/Y'),
                'actif'            => $a->actif,
                'image_url'        => $a->imageUrl(),
            ]),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'titre'            => 'required|string|max:255',
            'resume'           => 'nullable|string|max:500',
            'contenu'          => 'nullable|string',
            'date_publication' => 'nullable|date',
            'actif'            => 'boolean',
            'image'            => 'nullable|image|mimes:jpeg,png,jpg,webp|max:3072',
        ]);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('actualites', 'public');
        }

        Actualite::create($data);
        return back()->with('success', 'Actualité ajoutée avec succès.');
    }

    public function update(Request $request, Actualite $actualite)
    {
        $data = $request->validate([
            'titre'            => 'required|string|max:255',
            'resume'           => 'nullable|string|max:500',
            'contenu'          => 'nullable|string',
            'date_publication' => 'nullable|date',
            'actif'            => 'boolean',
            'image'            => 'nullable|image|mimes:jpeg,png,jpg,webp|max:3072',
        ]);

        if ($request->hasFile('image')) {
            if ($actualite->image) Storage::disk('public')->delete($actualite->image);
            $data['image'] = $request->file('image')->store('actualites', 'public');
        }

        $actualite->update($data);
        return back()->with('success', 'Actualité mise à jour.');
    }

    public function destroy(Actualite $actualite)
    {
        if ($actualite->image) Storage::disk('public')->delete($actualite->image);
        $actualite->delete();
        return back()->with('success', 'Actualité supprimée.');
    }
}
