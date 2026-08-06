<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAnggotaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nama' => 'required|string|max:255',
            'no_hp' => 'required|string|regex:/^08[0-9]{8,11}$/',
            'alamat' => 'required|string',
            'tanggal_daftar' => 'required|date|before_or_equal:today',
        ];
    }
}