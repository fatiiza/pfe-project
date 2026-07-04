<?php

namespace App\Repositories;

use App\Models\Payment;
use Illuminate\Database\Eloquent\Builder;

class PaymentRepository extends BaseRepository
{
    public function __construct()
    {
        parent::__construct(new Payment);
    }

    protected function applyFilters(Builder $query, array $filters): Builder
    {
        if (! empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (! empty($filters['client_id'])) {
            $query->where('client_id', $filters['client_id']);
        }

        if (! empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function (Builder $q) use ($search) {
                $q->where('payment_id', 'like', "%{$search}%")
                    ->orWhere('invoice_number', 'like', "%{$search}%");
            });
        }

        return $query->with(['client', 'company', 'serviceRequest'])->latest();
    }

    public function getLastPaymentForYear(int $year): ?Payment
    {
        return $this->query()
            ->where('payment_id', 'like', "PAY-{$year}-%")
            ->orderByDesc('payment_id')
            ->first();
    }
}
