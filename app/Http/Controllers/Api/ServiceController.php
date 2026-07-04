<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ServiceCategory;
use App\Repositories\ServiceRepository;
use Illuminate\Http\JsonResponse;

class ServiceController extends Controller
{
    public function __construct(protected ServiceRepository $repository)
    {
    }

    public function index(): JsonResponse
    {
        $categories = ServiceCategory::query()
            ->where('is_active', true)
            ->with(['services' => fn ($q) => $q->where('is_active', true)->orderBy('sort_order')])
            ->orderBy('sort_order')
            ->get();

        return response()->json(['data' => $categories]);
    }

    public function show(string $slug): JsonResponse
    {
        $service = $this->repository->findBySlug($slug);

        if (! $service || ! $service->is_active) {
            return response()->json(['message' => 'Service not found.'], 404);
        }

        return response()->json(['data' => $service]);
    }
}
