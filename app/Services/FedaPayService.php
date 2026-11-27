<?php

namespace App\Services;

use App\Models\Inscription;
use Illuminate\Support\Facades\Http;
use RuntimeException;

class FedaPayService
{
    private string $baseUrl;
    private string $secretKey;

    public function __construct()
    {
        $env = config('services.fedapay.env', 'sandbox');
        $this->baseUrl = $env === 'live'
            ? 'https://api.fedapay.com/v1'
            : 'https://sandbox-api.fedapay.com/v1';
        $this->secretKey = (string) config('services.fedapay.secret_key', '');
    }

    public function isConfigured(): bool
    {
        return $this->secretKey !== '';
    }

    /**
     * Crée une transaction FedaPay pour les frais d'inscription (15 000 FCFA)
     * et retourne l'ID de transaction et l'URL de paiement hébergée.
     *
     * @return array{transaction_id: string, checkout_url: string}
     */
    public function createTransaction(Inscription $inscription, string $callbackUrl): array
    {
        if (! $this->isConfigured()) {
            throw new RuntimeException('Clé API FedaPay non configurée (FEDAPAY_SECRET_KEY).');
        }

        $inscription->loadMissing('formation');

        $payload = [
            'description' => "Frais d'inscription - " . ($inscription->formation?->titre ?? 'Formation ACTION VITALE'),
            'amount'      => (int) ($inscription->frais_inscription ?: 15000),
            'currency'    => ['iso' => 'XOF'],
            'callback_url' => $callbackUrl,
            'customer'    => [
                'firstname' => $inscription->prenom,
                'lastname'  => $inscription->nom,
                'email'     => $inscription->email,
                'phone_number' => [
                    'number'  => $inscription->telephone,
                    'country' => 'bj',
                ],
            ],
        ];

        $response = Http::withToken($this->secretKey)
            ->acceptJson()
            ->post("{$this->baseUrl}/transactions", $payload);

        if (! $response->successful()) {
            throw new RuntimeException(
                'Erreur FedaPay (création transaction) : ' . ($response->json('message') ?? $response->body())
            );
        }

        $transaction = $response->json('v1/transaction') ?? $response->json('transaction') ?? $response->json();
        $transactionId = (string) ($transaction['id'] ?? '');

        if ($transactionId === '') {
            throw new RuntimeException('Identifiant de transaction FedaPay introuvable.');
        }

        $tokenResponse = Http::withToken($this->secretKey)
            ->acceptJson()
            ->post("{$this->baseUrl}/transactions/{$transactionId}/token");

        if (! $tokenResponse->successful()) {
            throw new RuntimeException(
                'Erreur FedaPay (génération lien paiement) : ' . ($tokenResponse->json('message') ?? $tokenResponse->body())
            );
        }

        $checkoutUrl = $tokenResponse->json('url');
        if (! $checkoutUrl) {
            throw new RuntimeException('URL de paiement FedaPay introuvable.');
        }

        return [
            'transaction_id' => $transactionId,
            'checkout_url'   => $checkoutUrl,
        ];
    }

    /**
     * Vérifie le statut d'une transaction FedaPay.
     */
    public function verifyTransaction(string $transactionId): array
    {
        if (! $this->isConfigured()) {
            throw new RuntimeException('Clé API FedaPay non configurée.');
        }

        $response = Http::withToken($this->secretKey)
            ->acceptJson()
            ->get("{$this->baseUrl}/transactions/{$transactionId}");

        if (! $response->successful()) {
            throw new RuntimeException('Impossible de vérifier la transaction FedaPay.');
        }

        return $response->json('v1/transaction') ?? $response->json('transaction') ?? $response->json();
    }
}
