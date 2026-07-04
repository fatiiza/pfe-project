<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PortfolioCategory;
use App\Models\PortfolioProject;
use Illuminate\Http\JsonResponse;

class PortfolioController extends Controller
{
    public function index(): JsonResponse
    {
        $categories = PortfolioCategory::query()
            ->with(['projects' => fn ($q) => $q->orderBy('sort_order')])
            ->orderBy('sort_order')
            ->get();

        return response()->json(['data' => $categories]);
    }

    public function show(string $slug): JsonResponse
    {
        $project = PortfolioProject::query()->where('slug', $slug)->with('category')->first();

        if (! $project) {
            return response()->json(['message' => 'Project not found.'], 404);
        }

        return response()->json(['data' => $project]);
    }

    public function featured(): JsonResponse
    {
        $projects = PortfolioProject::query()
            ->where('is_featured', true)
            ->with('category')
            ->orderBy('sort_order')
            ->limit(6)
            ->get();

        return response()->json(['data' => $projects]);
    }
}
