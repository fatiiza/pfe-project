<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\ServiceRequestSubmitRequest;
use App\Models\Company;
use App\Services\ClientService;
use App\Services\RequestService;
use Illuminate\Http\JsonResponse;

class ServiceRequestController extends Controller
{
    public function __construct(
        protected ClientService $clientService,
        protected RequestService $requestService,
    ) {
    }

    public function store(ServiceRequestSubmitRequest $request): JsonResponse
    {
        $client = $this->clientService->findOrCreateFromRequestData($request->validated());

        $companyId = null;
        if ($request->filled('company_name')) {
            $company = Company::query()->firstOrCreate(
                ['client_id' => $client->id, 'name' => $request->company_name],
                ['sector' => null, 'size' => null]
            );
            $companyId = $company->id;
        }

        $serviceRequest = $this->requestService->create([
            'client_id' => $client->id,
            'company_id' => $companyId,
            'service_id' => $request->service_id,
            'category' => $request->category,
            'budget' => $request->budget,
            'deadline' => $request->deadline,
            'description' => $request->description,
            'additional_notes' => $request->additional_notes,
            'priority' => $request->priority ?? 'medium',
            'ip_address' => $request->ip(),
            'browser' => $request->userAgent(),
        ]);

        return response()->json([
            'message' => 'Your service request has been submitted successfully.',
            'data' => [
                'request_id' => $serviceRequest->request_id,
                'status' => $serviceRequest->status,
            ],
        ], 201);
    }
}
