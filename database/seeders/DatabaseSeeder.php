<?php

namespace Database\Seeders;

use App\Models\Formation;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@actionvitale.com'],
            [
                'name'     => 'Super Admin',
                'password' => Hash::make('Admin@2027!'),
                'role'     => 'super_admin',
            ]
        );

        User::firstOrCreate(
            ['email' => 'gestionnaire@actionvitale.com'],
            [
                'name'     => 'Gestionnaire Formations',
                'password' => Hash::make('Gestion@2027!'),
                'role'     => 'gestionnaire',
            ]
        );

        if (Formation::count() === 0) {
            Formation::create([
                'titre'       => 'Stylisme & Modélisme',
                'description' => 'Formation pratique en coupe, couture, patronage et création de collections de mode.',
                'categorie'   => 'Stylisme & Modélisme',
                'duree'       => '6 mois',
                'prix'        => 150000,
                'places_max'  => 25,
                'actif'       => true,
            ]);

            Formation::create([
                'titre'       => 'Sérigraphie & Graphisme',
                'description' => 'Maîtrisez l\'impression textile, la signalétique et les outils de conception graphique.',
                'categorie'   => 'Sérigraphie & Graphisme',
                'duree'       => '3 mois',
                'prix'        => 95000,
                'places_max'  => 20,
                'actif'       => true,
            ]);

            Formation::create([
                'titre'       => 'Informatique & Bureautique',
                'description' => 'Initiation et perfectionnement en bureautique, gestion numérique et outils web.',
                'categorie'   => 'Informatique',
                'duree'       => '3 mois',
                'prix'        => 75000,
                'places_max'  => 30,
                'actif'       => true,
            ]);
        }
    }
}
