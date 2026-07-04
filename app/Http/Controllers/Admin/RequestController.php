<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateRequestStatusRequest;
use App\Models\ServiceRequest;
use App\Repositories\ServiceRequestRepository;
use App\Services\ExportService;
use App\Services\RequestService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RequestController extends Controller
{
    public function __construct(
        protected ServiceRequestRepository $repository,
        protected RequestService $requestService,
        protected ExportService $exportService,
    ) {
    }

    public function index(Request $request): JsonResponse
    {
        $requests = $this->repository->paginate(
            $request->integer('per_page', 15),
            $request->only(['status', 'priority', 'client_id', 'assigned_admin_id', 'search'])
        );

        return response()->json($requests);
    }

    public function show(ServiceRequest $serviceRequest): JsonResponse
    {
        return response()->json([
            'data' => $serviceRequest->load(['client', 'company', 'service', 'assignedAdmin', 'statusHistory.admin', 'files']),
        ]);
    }

    public function updateStatus(UpdateRequestStatusRequest $formRequest, ServiceRequest $serviceRequest): JsonResponse
    {
        $data = $formRequest->validated();

        if (isset($data['assigned_admin_id'])) {
            $serviceRequest->update(['assigned_admin_id' => $data['assigned_admin_id']]);
        }

        $updated = $this->requestService->updateStatus(
            $serviceRequest,
            $data['status'],
            $formRequest->user()->id,
            $data['notes'] ?? null
        );

        return response()->json(['data' => $updated]);
    }

    public function export(Request $request)
    {
        $requests = $this->repository->query()
            ->when($request->status, fn ($q, $s) => $q->where('status', $s))
            ->with(['client', 'service'])
            ->get();

        return $this->exportService->exportRequestsCsv($requests);
    }
}
