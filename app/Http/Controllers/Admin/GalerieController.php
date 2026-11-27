<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Galerie;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class GalerieController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Galerie/Index', [
            'galerie' => Galerie::latest()->get()->map(fn($g) => [
                'id'         => $g->id,
                'sous_titre' => $g->sous_titre,
                'categorie'  => $g->categorie,
                'actif'      => $g->actif,
                'image_url'  => $g->imageUrl(),
            ]),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'images'     => 'required_without:image|array|min:1',
            'images.*'   => 'image|mimes:jpeg,png,jpg,webp|max:4096',
            'image'      => 'required_without:images|image|mimes:jpeg,png,jpg,webp|max:4096',
            'sous_titre' => 'nullable|string|max:255',
            'categorie'  => 'nullable|string|max:100',
            'actif'      => 'boolean',
        ]);

        $files = $request->file('images') ?? ($request->file('image') ? [$request->file('image')] : []);
        $count = 0;

        foreach ($files as $file) {
            Galerie::create([
                'image'      => $file->store('galerie', 'public'),
                'sous_titre' => $data['sous_titre'] ?? null,
                'categorie'  => $data['categorie'] ?? null,
                'actif'      => $data['actif'] ?? true,
            ]);
            $count++;
        }

        return back()->with('success', $count > 1
            ? "{$count} photos ajoutées à la galerie."
            : 'Photo ajoutée à la galerie.'
        );
    }

    public function update(Request $request, Galerie $galerie)
    {
        $data = $request->validate([
            'image'      => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096',
            'sous_titre' => 'nullable|string|max:255',
            'categorie'  => 'nullable|string|max:100',
            'actif'      => 'boolean',
        ]);

        if ($request->hasFile('image')) {
            if ($galerie->image) Storage::disk('public')->delete($galerie->image);
            $data['image'] = $request->file('image')->store('galerie', 'public');
        } else {
            unset($data['image']);
        }

        $galerie->update($data);
        return back()->with('success', 'Élément de galerie mis à jour.');
    }

    public function destroy(Galerie $galerie)
    {
        if ($galerie->image) Storage::disk('public')->delete($galerie->image);
        $galerie->delete();
        return back()->with('success', 'Image supprimée de la galerie.');
    }
}
