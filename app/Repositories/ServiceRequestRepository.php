<?php

namespace App\Repositories;

use App\Models\ServiceRequest;
use Illuminate\Database\Eloquent\Builder;

class ServiceRequestRepository extends BaseRepository
{
    public function __construct()
    {
        parent::__construct(new ServiceRequest);
    }

    protected function applyFilters(Builder $query, array $filters): Builder
    {
        if (! empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (! empty($filters['priority'])) {
            $query->where('priority', $filters['priority']);
        }

        if (! empty($filters['client_id'])) {
            $query->where('client_id', $filters['client_id']);
        }

        if (! empty($filters['assigned_admin_id'])) {
            $query->where('assigned_admin_id', $filters['assigned_admin_id']);
        }

        if (! empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function (Builder $q) use ($search) {
                $q->where('request_id', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%");
            });
        }

        return $query->with(['client', 'service', 'company', 'assignedAdmin'])->latest();
    }

    public function getLastRequestForYear(int $year): ?ServiceRequest
    {
        return $this->query()
            ->where('request_id', 'like', "IBS-{$year}-%")
            ->orderByDesc('request_id')
            ->first();
    }
}
