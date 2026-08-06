<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateAnggotaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'nama' => 'sometimes|required|string|max:255',
            'no_hp' => 'sometimes|required|string|regex:/^08[0-9]{8,11}$/',
            'alamat' => 'sometimes|required|string',
            'tanggal_daftar' => 'sometimes|required|date|before_or_equal:today',
        ];
    }
}