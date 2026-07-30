<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\KategoriController;
use App\Http\Controllers\KomikController;
use App\Http\Controllers\AnggotaController;

Route::apiResource('kategori', KategoriController::class);
Route::apiResource('komiks', KomikController::class);
Route::apiResource('anggota', AnggotaController::class);