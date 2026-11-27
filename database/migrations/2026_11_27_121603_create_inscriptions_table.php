<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('inscriptions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('formation_id')->constrained()->cascadeOnDelete();
            $table->string('nom');
            $table->string('prenom');
            $table->string('email');
            $table->string('telephone');
            $table->string('niveau_etude');             // ex: BEPC, BAC, Licence…
            $table->text('message')->nullable();
            $table->string('piece_identite')->nullable(); // fichier uploadé
            $table->unsignedInteger('frais_inscription')->default(15000);
            $table->enum('paiement_statut', ['en_attente', 'paye', 'echoue'])
                  ->default('en_attente');
            $table->string('fedapay_transaction_id')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->enum('statut', ['en_attente', 'validee', 'refusee', 'en_liste_attente'])
                  ->default('en_attente');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inscriptions');
    }
};
