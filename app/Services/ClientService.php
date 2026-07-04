<?php

namespace App\Services;

use App\Models\Client;
use App\Models\Company;
use App\Repositories\ClientRepository;
use Illuminate\Support\Facades\DB;

class ClientService
{
    public function __construct(protected ClientRepository $repository)
    {
    }

    public function findOrCreateFromRequestData(array $data): Client
    {
        $client = $this->repository->findByEmail($data['email']);

        if ($client) {
            $client->update(array_filter([
                'first_name' => $data['first_name'] ?? $client->first_name,
                'last_name' => $data['last_name'] ?? $client->last_name,
                'phone' => $data['phone'] ?? $client->phone,
                'country' => $data['country'] ?? $client->country,
                'city' => $data['city'] ?? $client->city,
            ]));

            return $client;
        }

        return $this->repository->create([
            'first_name' => $data['first_name'],
            'last_name' => $data['last_name'],
            'email' => $data['email'],
            'phone' => $data['phone'] ?? null,
            'country' => $data['country'] ?? null,
            'city' => $data['city'] ?? null,
            'status' => 'prospect',
            'priority' => 'medium',
        ]);
    }

    public function createWithCompany(array $clientData, ?array $companyData = null): Client
    {
        return DB::transaction(function () use ($clientData, $companyData) {
            $client = $this->repository->create($clientData);

            if ($companyData && ! empty($companyData['name'])) {
                $client->companies()->create($companyData);
            }

            return $client->load('companies');
        });
    }

    public function syncTags(Client $client, array $tagIds): void
    {
        $client->tagRelations()->sync($tagIds);
    }
}
