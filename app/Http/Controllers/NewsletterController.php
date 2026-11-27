<?php

namespace App\Http\Controllers;

use App\Models\NewsletterSubscriber;
use Illuminate\Http\Request;

class NewsletterController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'email' => 'required|email|max:255',
        ]);

        $exists = NewsletterSubscriber::where('email', $data['email'])->exists();
        if (! $exists) {
            NewsletterSubscriber::create($data);
        }

        return back()->with('newsletter_success', $exists
            ? 'Vous êtes déjà inscrit(e) à la newsletter ACTION VITALE.'
            : 'Merci ! Vous êtes maintenant inscrit(e) à la newsletter ACTION VITALE.'
        );
    }
}
