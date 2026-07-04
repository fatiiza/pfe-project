<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreMeetingRequest;
use App\Models\Meeting;
use App\Services\EmailService;
use App\Services\NotificationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MeetingController extends Controller
{
    public function __construct(
        protected NotificationService $notificationService,
        protected EmailService $emailService,
    ) {
    }

    public function index(Request $request): JsonResponse
    {
        $meetings = Meeting::query()
            ->with(['client', 'admin', 'serviceRequest'])
            ->when($request->status, fn ($q, $s) => $q->where('status', $s))
            ->when($request->admin_id, fn ($q, $id) => $q->where('admin_id', $id))
            ->latest('date')
            ->paginate($request->integer('per_page', 15));

        return response()->json($meetings);
    }

    public function store(StoreMeetingRequest $request): JsonResponse
    {
        $meeting = Meeting::query()->create($request->validated());
        $meeting->load(['client', 'admin']);

        $this->notificationService->notifyMeetingScheduled($meeting);
        $this->emailService->sendMeetingScheduled($meeting);

        return response()->json(['data' => $meeting], 201);
    }

    public function show(Meeting $meeting): JsonResponse
    {
        return response()->json([
            'data' => $meeting->load(['client', 'admin', 'serviceRequest']),
        ]);
    }

    public function update(Request $request, Meeting $meeting): JsonResponse
    {
        $request->validate([
            'title' => ['sometimes', 'string', 'max:255'],
            'date' => ['sometimes', 'date'],
            'time' => ['sometimes', 'date_format:H:i'],
            'location' => ['nullable', 'string'],
            'notes' => ['nullable', 'string'],
            'status' => ['sometimes', 'in:scheduled,completed,cancelled,rescheduled'],
        ]);

        $meeting->update($request->only(['title', 'date', 'time', 'location', 'notes', 'status']));

        return response()->json(['data' => $meeting->fresh(['client', 'admin'])]);
    }

    public function destroy(Meeting $meeting): JsonResponse
    {
        $meeting->delete();

        return response()->json(['message' => 'Meeting deleted successfully.']);
    }
}
