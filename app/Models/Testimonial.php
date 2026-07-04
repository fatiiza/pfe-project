<?php

namespace App\Models;

class Testimonial extends BaseModel
{
    protected $fillable = [
        'client_name',
        'client_title',
        'company',
        'content',
        'rating',
        'avatar',
        'is_featured',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
        ];
    }
}
