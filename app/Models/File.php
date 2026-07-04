<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\MorphTo;

class File extends BaseModel
{
    protected $fillable = [
        'fileable_type',
        'fileable_id',
        'file_name',
        'file_path',
        'disk',
        'mime_type',
        'size',
    ];

    public function fileable(): MorphTo
    {
        return $this->morphTo();
    }
}
