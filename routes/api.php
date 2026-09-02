<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\KategoriController;
use App\Http\Controllers\KomikController;
use App\Http\Controllers\AnggotaController;
use App\Http\Controllers\PeminjamanController;

Route::apiResource('kategori', KategoriController::class);
Route::apiResource('komiks', KomikController::class);
Route::apiResource('anggota', AnggotaController::class);
Route::post('/peminjaman', [PeminjamanController::class, 'store']);