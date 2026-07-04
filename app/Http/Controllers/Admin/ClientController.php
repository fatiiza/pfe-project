<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreClientRequest;
use App\Http\Requests\Admin\UpdateClientRequest;
use App\Models\Client;
use App\Repositories\ClientRepository;
use App\Services\ClientService;
use App\Services\ExportService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function __construct(
        protected ClientRepository $repository,
        protected ClientService $clientService,
        protected ExportService $exportService,
    ) {
    }

    public function index(Request $request): JsonResponse
    {
        $clients = $this->repository->paginate(
            $request->integer('per_page', 15),
            $request->only(['search', 'status', 'priority'])
        );

        return response()->json($clients);
    }

    public function store(StoreClientRequest $request): JsonResponse
    {
        $data = $request->validated();
        $tagIds = $data['tag_ids'] ?? [];
        $companyData = $data['company'] ?? null;
        unset($data['tag_ids'], $data['company']);

        $client = $this->clientService->createWithCompany($data, $companyData);

        if ($tagIds) {
            $this->clientService->syncTags($client, $tagIds);
        }

        return response()->json(['data' => $client->load(['companies', 'tagRelations'])], 201);
    }

    public function show(Client $client): JsonResponse
    {
        return response()->json([
            'data' => $client->load(['companies', 'tagRelations', 'clientNotes.admin', 'serviceRequests']),
        ]);
    }

    public function update(UpdateClientRequest $request, Client $client): JsonResponse
    {
        $data = $request->validated();
        $tagIds = $data['tag_ids'] ?? null;
        unset($data['tag_ids']);

        $client = $this->repository->update($client, $data);

        if ($tagIds !== null) {
            $this->clientService->syncTags($client, $tagIds);
        }

        return response()->json(['data' => $client->load(['companies', 'tagRelations'])]);
    }

    public function destroy(Client $client): JsonResponse
    {
        $this->repository->delete($client);

        return response()->json(['message' => 'Client deleted successfully.']);
    }

    public function export(Request $request)
    {
        $clients = $this->repository->query()
            ->when($request->status, fn ($q, $s) => $q->where('status', $s))
            ->get();

        return $this->exportService->exportClientsCsv($clients);
    }
}
