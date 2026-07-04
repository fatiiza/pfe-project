<?php

namespace App\Models;

class Partner extends BaseModel
{
    protected $fillable = [
        'name',
        'logo',
        'website',
        'description',
        'sort_order',
        'is_active',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
        ];
    }
}
