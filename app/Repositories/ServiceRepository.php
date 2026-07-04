<?php

namespace App\Repositories;

use App\Models\Service;

class ServiceRepository extends BaseRepository
{
    public function __construct()
    {
        parent::__construct(new Service);
    }

    public function getActiveWithCategory()
    {
        return $this->query()
            ->where('is_active', true)
            ->with('category')
            ->orderBy('sort_order')
            ->get();
    }

    public function findBySlug(string $slug): ?Service
    {
        return $this->query()->where('slug', $slug)->with('category')->first();
    }
}
