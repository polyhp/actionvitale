<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;

// Page d'accueil → HomeController
Route::get('/', [HomeController::class, 'index'])->name('home');
