<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class UpdateRequestStatusRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'status' => ['required', 'in:pending,accepted,rejected,completed,cancelled,archived'],
            'notes' => ['nullable', 'string', 'max:1000'],
            'assigned_admin_id' => ['nullable', 'exists:admins,id'],
        ];
    }
}
