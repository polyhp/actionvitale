<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('formations', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->text('description')->nullable();
            $table->string('categorie')->nullable();
            $table->string('duree')->nullable();         // ex: "3 mois", "6 semaines"
            $table->decimal('prix', 10, 2)->nullable();  // en FCFA
            $table->string('image')->nullable();         // chemin stockage local
            $table->integer('places_max')->default(20);
            $table->boolean('actif')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('formations');
    }
};
