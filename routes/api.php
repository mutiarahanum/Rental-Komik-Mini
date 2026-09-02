<?php

use App\Http\Controllers\AnggotaController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\KategoriController;
use App\Http\Controllers\KomikController;
use App\Http\Controllers\PeminjamanController;
use Illuminate\Support\Facades\Route;

// Endpoint publik untuk mendapatkan token
Route::post('/login', [AuthController::class, 'login'])->name('login');

// Semua route di dalam grup ini wajib menggunakan Bearer Token
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);

    // CRUD Kategori
    Route::apiResource('kategori', KategoriController::class);

    // CRUD Komik
    Route::apiResource('komik', KomikController::class);

    // CRUD Anggota
    Route::apiResource('anggota', AnggotaController::class);

    // CRUD Peminjaman
    Route::apiResource('peminjaman', PeminjamanController::class);

    // Pengembalian komik
    Route::put('/peminjaman/{id}/kembali', [PeminjamanController::class, 'kembali']);
});