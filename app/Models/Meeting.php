<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Meeting extends BaseModel
{
    protected $fillable = [
        'client_id',
        'service_request_id',
        'admin_id',
        'title',
        'date',
        'time',
        'location',
        'notes',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'date' => 'date',
        ];
    }

    public function client(): BelongsTo
    {
        return $this->belongsTo(Client::class);
    }

    public function serviceRequest(): BelongsTo
    {
        return $this->belongsTo(ServiceRequest::class);
    }

    public function admin(): BelongsTo
    {
        return $this->belongsTo(Admin::class);
    }
}
