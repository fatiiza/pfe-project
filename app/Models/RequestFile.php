<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RequestFile extends BaseModel
{
    protected $fillable = [
        'service_request_id',
        'file_name',
        'file_path',
        'file_type',
        'file_size',
        'uploaded_by_admin_id',
    ];

    public function serviceRequest(): BelongsTo
    {
        return $this->belongsTo(ServiceRequest::class);
    }

    public function uploadedBy(): BelongsTo
    {
        return $this->belongsTo(Admin::class, 'uploaded_by_admin_id');
    }
}
