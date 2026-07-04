<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PortfolioProject extends BaseModel
{
    protected $fillable = [
        'portfolio_category_id',
        'title',
        'slug',
        'description',
        'client_name',
        'project_url',
        'technologies',
        'images',
        'is_featured',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'technologies' => 'array',
            'images' => 'array',
            'is_featured' => 'boolean',
        ];
    }

    public function category(): BelongsTo
    {
        return $this->belongsTo(PortfolioCategory::class, 'portfolio_category_id');
    }
}
