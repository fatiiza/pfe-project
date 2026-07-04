<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class StorePaymentRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'client_id' => ['required', 'exists:clients,id'],
            'company_id' => ['nullable', 'exists:companies,id'],
            'service_request_id' => ['nullable', 'exists:service_requests,id'],
            'total_price' => ['required', 'numeric', 'min:0'],
            'deposit' => ['nullable', 'numeric', 'min:0'],
            'payment_method' => ['nullable', 'in:bank_transfer,credit_card,cash,check,paypal,other'],
            'due_date' => ['nullable', 'date'],
        ];
    }
}
