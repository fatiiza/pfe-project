<?php

namespace App\Repositories;

use App\Models\Notification;
use Illuminate\Database\Eloquent\Builder;

class NotificationRepository extends BaseRepository
{
    public function __construct()
    {
        parent::__construct(new Notification);
    }

    public function getUnreadForAdmin(int $adminId)
    {
        return $this->query()
            ->where('admin_id', $adminId)
            ->where('is_read', false)
            ->latest()
            ->get();
    }

    protected function applyFilters(Builder $query, array $filters): Builder
    {
        if (! empty($filters['admin_id'])) {
            $query->where('admin_id', $filters['admin_id']);
        }

        if (array_key_exists('is_read', $filters) && $filters['is_read'] !== null) {
            $query->where('is_read', (bool) $filters['is_read']);
        }

        return $query->latest();
    }
}
