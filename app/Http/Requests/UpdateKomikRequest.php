<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateKomikRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'judul' => ['required', 'string', 'max:255'],
            'penulis' => ['required', 'string', 'max:255'],
            'kategori_id' => ['required', 'integer', 'exists:kategori,id'],
            'stok' => ['required', 'integer', 'min:0'],
            // opsional, wajib PDF, maksimal 2 MB
            'file_pdf' => ['nullable', 'file', 'mimes:pdf', 'max:2048'],
            ];

    }
}