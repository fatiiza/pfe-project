<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RequestStatusHistory extends BaseModel
{
    protected $table = 'request_status_history';

    protected $fillable = [
        'service_request_id',
        'admin_id',
        'old_status',
        'new_status',
        'notes',
    ];

    public function serviceRequest(): BelongsTo
    {
        return $this->belongsTo(ServiceRequest::class);
    }

    public function admin(): BelongsTo
    {
        return $this->belongsTo(Admin::class);
    }
}
