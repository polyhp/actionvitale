<?php

namespace App\Http\Controllers;

use App\Mail\RecuInscriptionMail;
use App\Models\Formation;
use App\Models\Inscription;
use App\Services\FedaPayService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Throwable;

class InscriptionController extends Controller
{
    public function index()
    {
        return Inertia::render('Formations', [
            'formations' => Formation::where('actif', true)->latest()->get()->map(fn($f) => [
                'id'               => $f->id,
                'titre'            => $f->titre,
                'description'      => $f->description,
                'categorie'        => $f->categorie,
                'duree'            => $f->duree,
                'prix'             => $f->prix,
                'places_max'       => $f->places_max,
                'places_restantes' => $f->placesRestantes(),
                'image_url'        => $f->imageUrl(),
                'affiche_url'      => $f->afficheUrl(),
            ]),
        ]);
    }

    public function show(Formation $formation)
    {
        if (! $formation->actif) {
            abort(404);
        }

        return Inertia::render('FormationShow', [
            'formation' => [
                'id'               => $formation->id,
                'titre'            => $formation->titre,
                'description'      => $formation->description,
                'categorie'        => $formation->categorie,
                'duree'            => $formation->duree,
                'prix'             => $formation->prix,
                'places_max'       => $formation->places_max,
                'places_restantes' => $formation->placesRestantes(),
                'image_url'        => $formation->imageUrl(),
                'affiche_url'      => $formation->afficheUrl(),
            ],
        ]);
    }

    public function create(Request $request)
    {
        $formations = Formation::where('actif', true)->get(['id', 'titre', 'prix', 'duree']);
        $preselect  = $request->query('formation');

        return Inertia::render('Inscription', [
            'formations'        => $formations,
            'preselect'         => $preselect,
            'frais_inscription' => 15000,
        ]);
    }

    public function store(Request $request, FedaPayService $fedaPay)
    {
        $data = $request->validate([
            'formation_id'   => 'required|exists:formations,id',
            'nom'            => 'required|string|max:100',
            'prenom'         => 'required|string|max:100',
            'email'          => 'required|email|max:255',
            'telephone'      => 'required|string|max:30',
            'niveau_etude'   => 'required|string|max:100',
            'message'        => 'nullable|string|max:1000',
            'piece_identite' => 'nullable|file|mimes:jpeg,png,jpg,pdf|max:5120',
        ]);

        if ($request->hasFile('piece_identite')) {
            $data['piece_identite'] = $request->file('piece_identite')
                ->store('pieces_identite', 'public');
        }

        $data['frais_inscription'] = 15000;
        $data['paiement_statut']   = 'en_attente';
        $data['statut']            = 'en_attente';

        $inscription = Inscription::create($data);

        return $this->redirectToOnlinePayment($inscription, $fedaPay);
    }

    public function paymentPage(Inscription $inscription)
    {
        $inscription->load('formation');

        if ($inscription->isPaid()) {
            return redirect()->route('inscription.confirmation', ['inscription' => $inscription->id]);
        }

        return Inertia::render('InscriptionPaiement', [
            'inscription' => [
                'id'                => $inscription->id,
                'nom_complet'       => "{$inscription->prenom} {$inscription->nom}",
                'email'             => $inscription->email,
                'telephone'         => $inscription->telephone,
                'formation'         => $inscription->formation?->titre,
                'frais_inscription' => $inscription->frais_inscription,
                'paiement_statut'   => $inscription->paiement_statut,
            ],
        ]);
    }

    public function retryPayment(Inscription $inscription, FedaPayService $fedaPay)
    {
        if ($inscription->isPaid()) {
            return redirect()->route('inscription.confirmation', ['inscription' => $inscription->id]);
        }

        return $this->redirectToOnlinePayment($inscription, $fedaPay);
    }

    public function fedapayCallback(Request $request, Inscription $inscription, FedaPayService $fedaPay)
    {
        $transactionId = (string) ($request->query('id') ?: $inscription->fedapay_transaction_id);

        if ($transactionId === '') {
            $inscription->update(['paiement_statut' => 'echoue']);
            return redirect()->route('inscription.paiement', ['inscription' => $inscription->id])
                ->with('error', 'Transaction introuvable. Veuillez réessayer le paiement en ligne.');
        }

        try {
            $transaction = $fedaPay->verifyTransaction($transactionId);
            $status = $transaction['status'] ?? null;

            if ($status === 'approved') {
                $inscription->update([
                    'fedapay_transaction_id' => $transactionId,
                    'paiement_statut'        => 'paye',
                    'paid_at'                => now(),
                ]);

                // Envoi du reçu officiel ACTION VITALE par e-mail à l'apprenant
                try {
                    Mail::to($inscription->email)->send(new RecuInscriptionMail($inscription));
                } catch (Throwable $mailError) {
                    Log::error('Erreur envoi reçu inscription ACTION VITALE : ' . $mailError->getMessage());
                }

                return redirect()->route('inscription.confirmation', ['inscription' => $inscription->id])
                    ->with('success', 'Paiement de 15 000 FCFA confirmé ! Votre reçu a été envoyé par e-mail.');
            }

            $inscription->update([
                'fedapay_transaction_id' => $transactionId,
                'paiement_statut'        => $status === 'declined' || $status === 'canceled' ? 'echoue' : 'en_attente',
            ]);

            return redirect()->route('inscription.paiement', ['inscription' => $inscription->id])
                ->with('error', 'Le paiement n\'a pas été finalisé. Vous pouvez réessayer ci-dessous.');
        } catch (Throwable $e) {
            return redirect()->route('inscription.paiement', ['inscription' => $inscription->id])
                ->with('error', 'Erreur lors de la vérification du paiement. Veuillez réessayer.');
        }
    }

    public function confirmation(Request $request)
    {
        $inscription = null;
        if ($request->filled('inscription')) {
            $found = Inscription::with('formation')->find($request->query('inscription'));
            if ($found) {
                $inscription = [
                    'id'                => $found->id,
                    'numero_recu'       => sprintf('AV-REC-%s-%04d', ($found->paid_at ?? $found->created_at)->format('Y'), $found->id),
                    'nom_complet'       => "{$found->prenom} {$found->nom}",
                    'email'             => $found->email,
                    'formation'         => $found->formation?->titre,
                    'frais_inscription' => $found->frais_inscription,
                    'paiement_statut'   => $found->paiement_statut,
                    'paid_at'           => ($found->paid_at ?? now())->format('d/m/Y à H:i'),
                ];
            }
        }

        return Inertia::render('InscriptionConfirmation', [
            'inscription' => $inscription,
        ]);
    }

    private function redirectToOnlinePayment(Inscription $inscription, FedaPayService $fedaPay)
    {
        try {
            $callbackUrl = route('inscription.fedapay.callback', ['inscription' => $inscription->id]);
            $result = $fedaPay->createTransaction($inscription, $callbackUrl);

            $inscription->update([
                'fedapay_transaction_id' => $result['transaction_id'],
            ]);

            return Inertia::location($result['checkout_url']);
        } catch (Throwable $e) {
            Log::error('Erreur passerelle paiement : ' . $e->getMessage());
            return redirect()->route('inscription.paiement', ['inscription' => $inscription->id])
                ->with('error', 'Le service de paiement en ligne est momentanément indisponible. Veuillez réessayer.');
        }
    }
}
