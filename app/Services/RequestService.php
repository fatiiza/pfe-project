<?php

namespace App\Services;

use App\Models\ServiceRequest;
use App\Repositories\ServiceRequestRepository;
use Illuminate\Support\Facades\DB;

class RequestService
{
    public function __construct(
        protected ServiceRequestRepository $repository,
        protected NotificationService $notificationService,
        protected EmailService $emailService,
    ) {
    }

    public function generateRequestId(): string
    {
        $year = now()->year;
        $lastRequest = $this->repository->getLastRequestForYear($year);

        if ($lastRequest) {
            $lastNumber = (int) substr($lastRequest->request_id, -5);
            $nextNumber = $lastNumber + 1;
        } else {
            $nextNumber = 1;
        }

        return sprintf('IBS-%d-%05d', $year, $nextNumber);
    }

    public function create(array $data): ServiceRequest
    {
        return DB::transaction(function () use ($data) {
            $data['request_id'] = $this->generateRequestId();
            $data['status'] = $data['status'] ?? 'pending';

            $request = $this->repository->create($data);

            $request->statusHistory()->create([
                'new_status' => $request->status,
                'notes' => 'Request submitted',
            ]);

            $this->notificationService->notifyAdminsOfNewRequest($request);
            $this->emailService->sendRequestSubmitted($request);

            return $request->load(['client', 'service', 'company']);
        });
    }

    public function updateStatus(ServiceRequest $request, string $status, ?int $adminId = null, ?string $notes = null): ServiceRequest
    {
        return DB::transaction(function () use ($request, $status, $adminId, $notes) {
            $oldStatus = $request->status;

            $request->update(['status' => $status]);

            $request->statusHistory()->create([
                'admin_id' => $adminId,
                'old_status' => $oldStatus,
                'new_status' => $status,
                'notes' => $notes,
            ]);

            match ($status) {
                'accepted' => $this->emailService->sendRequestAccepted($request),
                'rejected' => $this->emailService->sendRequestRejected($request),
                default => null,
            };

            return $request->fresh(['client', 'service', 'statusHistory']);
        });
    }
}
