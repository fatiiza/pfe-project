<?php

namespace App\Models;

class Career extends BaseModel
{
    protected $fillable = [
        'title',
        'slug',
        'department',
        'location',
        'employment_type',
        'description',
        'requirements',
        'salary_range',
        'is_active',
        'deadline',
    ];

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'deadline' => 'date',
        ];
    }
}
