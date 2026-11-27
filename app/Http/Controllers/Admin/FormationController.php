<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Formation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class FormationController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Formations/Index', [
            'formations' => Formation::latest()->get()->map(fn($f) => [
                'id'         => $f->id,
                'titre'      => $f->titre,
                'categorie'  => $f->categorie,
                'prix'       => $f->prix,
                'duree'      => $f->duree,
                'places_max' => $f->places_max,
                'actif'      => $f->actif,
                'image_url'   => $f->imageUrl(),
                'affiche_url' => $f->afficheUrl(),
                'nb_inscrits' => $f->inscriptions()->count(),
            ]),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Formations/Form', ['formation' => null]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'titre'       => 'required|string|max:255',
            'description' => 'nullable|string',
            'categorie'   => 'nullable|string|max:100',
            'duree'       => 'nullable|string|max:100',
            'prix'        => 'nullable|numeric|min:0',
            'places_max'  => 'required|integer|min:1',
            'actif'       => 'boolean',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'affiche'     => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096',
        ]);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('formations', 'public');
        }
        if ($request->hasFile('affiche')) {
            $data['affiche'] = $request->file('affiche')->store('formations/affiches', 'public');
        }

        Formation::create($data);

        return redirect()->route('admin.formations.index')
            ->with('success', 'Formation créée avec succès.');
    }

    public function edit(Formation $formation)
    {
        return Inertia::render('Admin/Formations/Form', [
            'formation' => array_merge($formation->toArray(), [
                'image_url'   => $formation->imageUrl(),
                'affiche_url' => $formation->afficheUrl(),
            ]),
        ]);
    }

    public function update(Request $request, Formation $formation)
    {
        $data = $request->validate([
            'titre'       => 'required|string|max:255',
            'description' => 'nullable|string',
            'categorie'   => 'nullable|string|max:100',
            'duree'       => 'nullable|string|max:100',
            'prix'        => 'nullable|numeric|min:0',
            'places_max'  => 'required|integer|min:1',
            'actif'       => 'boolean',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048',
            'affiche'     => 'nullable|image|mimes:jpeg,png,jpg,webp|max:4096',
        ]);

        if ($request->hasFile('image')) {
            if ($formation->image) Storage::disk('public')->delete($formation->image);
            $data['image'] = $request->file('image')->store('formations', 'public');
        }
        if ($request->hasFile('affiche')) {
            if ($formation->affiche) Storage::disk('public')->delete($formation->affiche);
            $data['affiche'] = $request->file('affiche')->store('formations/affiches', 'public');
        }

        $formation->update($data);

        return redirect()->route('admin.formations.index')
            ->with('success', 'Formation mise à jour.');
    }

    public function destroy(Formation $formation)
    {
        if ($formation->image) Storage::disk('public')->delete($formation->image);
        if ($formation->affiche) Storage::disk('public')->delete($formation->affiche);
        $formation->delete();
        return back()->with('success', 'Formation supprimée.');
    }
}
