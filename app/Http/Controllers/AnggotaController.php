<?php

namespace App\Http\Controllers;

use App\Models\Anggota;
use Illuminate\Http\Request;
use App\Http\Requests\StoreAnggotaRequest;
use App\Http\Requests\UpdateAnggotaRequest;
use App\Http\Resources\AnggotaResource;

class AnggotaController extends Controller
{
    public function index()
    {
        return AnggotaResource::collection(Anggota::all());
    }

    public function show(string $id)
    {
        return new AnggotaResource(
            Anggota::findOrFail($id)
        );
    }

    public function store(StoreAnggotaRequest $request)
    {
        $anggota = Anggota::create($request->validated());

        return new AnggotaResource($anggota);
    }

    public function update(UpdateAnggotaRequest $request, string $id)
    {
        $anggota = Anggota::findOrFail($id);

        $anggota->update($request->validated());

        return new AnggotaResource($anggota);
    }

    public function destroy(string $id)
    {
        $anggota = Anggota::findOrFail($id);

        $anggota->delete();

        return response()->json([
            'message' => 'Anggota berhasil dihapus',
        ]);
    }
}