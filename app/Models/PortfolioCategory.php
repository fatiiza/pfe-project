<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\HasMany;

class PortfolioCategory extends BaseModel
{
    protected $fillable = [
        'name',
        'slug',
        'description',
        'sort_order',
    ];

    public function projects(): HasMany
    {
        return $this->hasMany(PortfolioProject::class);
    }
}
