<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Repositories\NotificationRepository;
use App\Services\NotificationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function __construct(
        protected NotificationRepository $repository,
        protected NotificationService $notificationService,
    ) {
    }

    public function index(Request $request): JsonResponse
    {
        $notifications = $this->repository->paginate(
            $request->integer('per_page', 20),
            [
                'admin_id' => $request->user()->id,
                'is_read' => $request->has('is_read') ? $request->boolean('is_read') : null,
            ]
        );

        return response()->json($notifications);
    }

    public function unreadCount(Request $request): JsonResponse
    {
        $count = $this->repository->query()
            ->where('admin_id', $request->user()->id)
            ->where('is_read', false)
            ->count();

        return response()->json(['count' => $count]);
    }

    public function markAsRead(int $notification): JsonResponse
    {
        $this->notificationService->markAsRead($notification);

        return response()->json(['message' => 'Notification marked as read.']);
    }

    public function markAllAsRead(Request $request): JsonResponse
    {
        $this->notificationService->markAllAsRead($request->user()->id);

        return response()->json(['message' => 'All notifications marked as read.']);
    }
}
