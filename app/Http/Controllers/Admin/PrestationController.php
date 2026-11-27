<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Prestation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PrestationController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Prestations/Index', [
            'prestations' => Prestation::latest()->get()->map(fn($p) => [
                'id'          => $p->id,
                'titre'       => $p->titre,
                'description' => $p->description,
                'icone'       => $p->icone,
                'actif'       => $p->actif,
                'image_url'   => $p->imageUrl(),
            ]),
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'titre'       => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'icone'       => 'nullable|string|max:50',
            'actif'       => 'boolean',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:3072',
        ]);

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('prestations', 'public');
        }

        Prestation::create($data);
        return back()->with('success', 'Prestation ajoutée avec succès.');
    }

    public function update(Request $request, Prestation $prestation)
    {
        $data = $request->validate([
            'titre'       => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'icone'       => 'nullable|string|max:50',
            'actif'       => 'boolean',
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,webp|max:3072',
        ]);

        if ($request->hasFile('image')) {
            if ($prestation->image) Storage::disk('public')->delete($prestation->image);
            $data['image'] = $request->file('image')->store('prestations', 'public');
        }

        $prestation->update($data);
        return back()->with('success', 'Prestation mise à jour.');
    }

    public function destroy(Prestation $prestation)
    {
        if ($prestation->image) Storage::disk('public')->delete($prestation->image);
        $prestation->delete();
        return back()->with('success', 'Prestation supprimée.');
    }
}
