<?php

namespace App\Models;

class Contact extends BaseModel
{
    protected $fillable = [
        'name',
        'email',
        'phone',
        'subject',
        'message',
        'ip',
        'browser',
        'is_read',
    ];

    protected function casts(): array
    {
        return [
            'is_read' => 'boolean',
        ];
    }
}
