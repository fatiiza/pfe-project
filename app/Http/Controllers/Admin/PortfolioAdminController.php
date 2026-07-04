<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PortfolioCategory;
use App\Models\PortfolioProject;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PortfolioAdminController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $projects = PortfolioProject::query()
            ->with('category')
            ->when($request->category_id, fn ($q, $id) => $q->where('portfolio_category_id', $id))
            ->orderBy('sort_order')
            ->paginate($request->integer('per_page', 15));

        return response()->json($projects);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'portfolio_category_id' => ['required', 'exists:portfolio_categories,id'],
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:portfolio_projects,slug'],
            'description' => ['nullable', 'string'],
            'client_name' => ['nullable', 'string', 'max:255'],
            'project_url' => ['nullable', 'url'],
            'technologies' => ['nullable', 'array'],
            'images' => ['nullable', 'array'],
            'is_featured' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $data['slug'] = $data['slug'] ?? Str::slug($data['title']);

        $project = PortfolioProject::query()->create($data);

        return response()->json(['data' => $project->load('category')], 201);
    }

    public function show(PortfolioProject $portfolio): JsonResponse
    {
        return response()->json(['data' => $portfolio->load('category')]);
    }

    public function update(Request $request, PortfolioProject $portfolio): JsonResponse
    {
        $data = $request->validate([
            'portfolio_category_id' => ['sometimes', 'exists:portfolio_categories,id'],
            'title' => ['sometimes', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:portfolio_projects,slug,'.$portfolio->id],
            'description' => ['nullable', 'string'],
            'client_name' => ['nullable', 'string', 'max:255'],
            'project_url' => ['nullable', 'url'],
            'technologies' => ['nullable', 'array'],
            'images' => ['nullable', 'array'],
            'is_featured' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $portfolio->update($data);

        return response()->json(['data' => $portfolio->fresh('category')]);
    }

    public function destroy(PortfolioProject $portfolio): JsonResponse
    {
        $portfolio->delete();

        return response()->json(['message' => 'Portfolio project deleted successfully.']);
    }

    public function categories(): JsonResponse
    {
        return response()->json([
            'data' => PortfolioCategory::query()->withCount('projects')->orderBy('sort_order')->get(),
        ]);
    }
}
