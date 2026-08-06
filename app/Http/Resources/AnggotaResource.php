<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AnggotaResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray($request): array
    {
    return [
        'id' => $this->id,
        'nama' => $this->nama,
        'no_hp' => substr($this->no_hp, 0, 4) . '****' . substr($this->no_hp, -2),
        'alamat' => substr($this->alamat, 0, 20) . '...',
        'tanggal_daftar' => $this->tanggal_daftar,
        'created_at' => $this->created_at,
    ];
    }
}
