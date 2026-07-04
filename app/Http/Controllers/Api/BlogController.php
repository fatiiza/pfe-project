<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogCategory;
use App\Repositories\BlogPostRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BlogController extends Controller
{
    public function __construct(protected BlogPostRepository $repository)
    {
    }

    public function index(Request $request): JsonResponse
    {
        $posts = $this->repository->paginate(
            $request->integer('per_page', 12),
            ['published' => true, 'category_id' => $request->category_id, 'search' => $request->search]
        );

        return response()->json($posts);
    }

    public function show(string $slug): JsonResponse
    {
        $post = $this->repository->findPublishedBySlug($slug);

        if (! $post) {
            return response()->json(['message' => 'Post not found.'], 404);
        }

        return response()->json(['data' => $post]);
    }

    public function categories(): JsonResponse
    {
        $categories = BlogCategory::query()->withCount(['posts' => fn ($q) => $q->where('is_published', true)])->get();

        return response()->json(['data' => $categories]);
    }
}
