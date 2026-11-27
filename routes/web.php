<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\InscriptionController;
use App\Http\Controllers\NewsletterController;
use App\Http\Controllers\Auth\AdminAuthController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\FormationController;
use App\Http\Controllers\Admin\InscriptionAdminController;
use App\Http\Controllers\Admin\AdminUserController;
use App\Http\Controllers\Admin\ActualiteController;
use App\Http\Controllers\Admin\PrestationController;
use App\Http\Controllers\Admin\PartenaireController;
use App\Http\Controllers\Admin\GalerieController;

// ── PAGES PUBLIQUES ───────────────────────────────────────
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::post('/newsletter', [NewsletterController::class, 'store'])->name('newsletter.store');

Route::get('/formations', [InscriptionController::class, 'index'])->name('formations');
Route::get('/formations/{formation}', [InscriptionController::class, 'show'])->name('formations.show');
Route::get('/inscription', [InscriptionController::class, 'create'])->name('inscription.create');
Route::post('/inscription', [InscriptionController::class, 'store'])->name('inscription.store');
Route::get('/inscription/{inscription}/paiement', [InscriptionController::class, 'paymentPage'])->name('inscription.paiement');
Route::post('/inscription/{inscription}/paiement', [InscriptionController::class, 'retryPayment'])->name('inscription.paiement.retry');
Route::get('/inscription/{inscription}/fedapay/callback', [InscriptionController::class, 'fedapayCallback'])->name('inscription.fedapay.callback');
Route::get('/inscription/confirmation', [InscriptionController::class, 'confirmation'])->name('inscription.confirmation');

// ── INVITATION ADMIN (PUBLIC AVEC TOKEN) ──────────────────
Route::get('/admin/invitation/{token}', [AdminUserController::class, 'showAccept'])->name('admin.invitation.show');
Route::post('/admin/invitation/{token}', [AdminUserController::class, 'accept'])->name('admin.invitation.accept');

// ── ADMIN AUTH ────────────────────────────────────────────
Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', [AdminAuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AdminAuthController::class, 'login'])->name('login.post');
    Route::post('/logout', [AdminAuthController::class, 'logout'])->name('logout');

    // Routes protégées (admin + gestionnaire)
    Route::middleware(['auth', 'admin'])->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

        // Formations CRUD
        Route::resource('formations', FormationController::class)->except(['show']);

        // Inscriptions
        Route::get('/inscriptions', [InscriptionAdminController::class, 'index'])->name('inscriptions.index');
        Route::get('/inscriptions/{inscription}', [InscriptionAdminController::class, 'show'])->name('inscriptions.show');
        Route::patch('/inscriptions/{inscription}/statut', [InscriptionAdminController::class, 'updateStatut'])->name('inscriptions.statut');

        // Gestion Admins & Invitations
        Route::get('/admins', [AdminUserController::class, 'index'])->name('admins.index');
        Route::post('/admins/invite', [AdminUserController::class, 'invite'])->name('admins.invite');
        Route::delete('/admins/invitations/{invitation}', [AdminUserController::class, 'destroyInvitation'])->name('admins.invitations.destroy');

        // Actualités, Prestations, Partenaires, Galerie
        Route::resource('actualites', ActualiteController::class)->only(['index', 'store', 'update', 'destroy']);
        Route::resource('prestations', PrestationController::class)->only(['index', 'store', 'update', 'destroy']);
        Route::resource('partenaires', PartenaireController::class)->only(['index', 'store', 'update', 'destroy']);
        Route::resource('galerie', GalerieController::class)->only(['index', 'store', 'update', 'destroy']);
    });
});
