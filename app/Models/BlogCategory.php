<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\HasMany;

class BlogCategory extends BaseModel
{
    protected $fillable = [
        'name',
        'slug',
        'description',
    ];

    public function posts(): HasMany
    {
        return $this->hasMany(BlogPost::class);
    }
}
