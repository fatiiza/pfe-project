<?php

namespace App\Services;

use App\Models\Admin;
use App\Models\Meeting;
use App\Models\ServiceRequest;
use App\Repositories\NotificationRepository;

class NotificationService
{
    public function __construct(protected NotificationRepository $repository)
    {
    }

    public function create(int $adminId, string $type, string $title, string $message, ?array $data = null)
    {
        return $this->repository->create([
            'admin_id' => $adminId,
            'type' => $type,
            'title' => $title,
            'message' => $message,
            'data' => $data,
            'is_read' => false,
        ]);
    }

    public function notifyAdminsOfNewRequest(ServiceRequest $request): void
    {
        $admins = Admin::query()->where('is_active', true)->get();

        foreach ($admins as $admin) {
            $this->create(
                $admin->id,
                'new_request',
                'New Service Request',
                "Request {$request->request_id} submitted by {$request->client->full_name}",
                ['request_id' => $request->id, 'request_number' => $request->request_id]
            );
        }
    }

    public function notifyMeetingScheduled(Meeting $meeting): void
    {
        $this->create(
            $meeting->admin_id,
            'meeting_scheduled',
            'Meeting Scheduled',
            "Meeting '{$meeting->title}' scheduled for {$meeting->date->format('M d, Y')}",
            ['meeting_id' => $meeting->id]
        );
    }

    public function markAsRead(int $notificationId): void
    {
        $notification = $this->repository->findOrFail($notificationId);
        $notification->update(['is_read' => true]);
    }

    public function markAllAsRead(int $adminId): void
    {
        $this->repository->query()
            ->where('admin_id', $adminId)
            ->where('is_read', false)
            ->update(['is_read' => true]);
    }
}
