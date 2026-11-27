<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Partenaire;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PartenaireController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Partenaires/Index', [
            'partenaires' => Partenaire::latest()->get()->map(fn($p) => [
                'id'          => $p->id,
                'nom'         => $p->nom,
                'site_web'    => $p->site_web,
                'description' => $p->description,
                'actif'       => $p->actif,
                'logo_url'    => $p->logoUrl(),
            ]),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'nom'         => 'required|string|max:255',
            'site_web'    => 'nullable|url|max:255',
            'description' => 'nullable|string|max:500',
            'actif'       => 'boolean',
            'logo'        => 'nullable|image|mimes:jpeg,png,jpg,webp,svg|max:2048',
        ]);

        if ($request->hasFile('logo')) {
            $data['logo'] = $request->file('logo')->store('partenaires', 'public');
        }

        Partenaire::create($data);
        return back()->with('success', 'Partenaire ajouté avec succès.');
    }

    public function update(Request $request, Partenaire $partenaire)
    {
        $data = $request->validate([
            'nom'         => 'required|string|max:255',
            'site_web'    => 'nullable|url|max:255',
            'description' => 'nullable|string|max:500',
            'actif'       => 'boolean',
            'logo'        => 'nullable|image|mimes:jpeg,png,jpg,webp,svg|max:2048',
        ]);

        if ($request->hasFile('logo')) {
            if ($partenaire->logo) Storage::disk('public')->delete($partenaire->logo);
            $data['logo'] = $request->file('logo')->store('partenaires', 'public');
        }

        $partenaire->update($data);
        return back()->with('success', 'Partenaire mis à jour.');
    }

    public function destroy(Partenaire $partenaire)
    {
        if ($partenaire->logo) Storage::disk('public')->delete($partenaire->logo);
        $partenaire->delete();
        return back()->with('success', 'Partenaire supprimé.');
    }
}
