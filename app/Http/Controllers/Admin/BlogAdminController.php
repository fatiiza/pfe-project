<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoreBlogPostRequest;
use App\Http\Requests\Admin\UpdateBlogPostRequest;
use App\Models\BlogPost;
use App\Repositories\BlogPostRepository;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BlogAdminController extends Controller
{
    public function __construct(protected BlogPostRepository $repository)
    {
    }

    public function index(Request $request): JsonResponse
    {
        $posts = $this->repository->paginate(
            $request->integer('per_page', 15),
            $request->only(['search', 'category_id'])
        );

        return response()->json($posts);
    }

    public function store(StoreBlogPostRequest $request): JsonResponse
    {
        $data = $request->validated();
        $data['admin_id'] = $request->user()->id;
        $data['slug'] = $data['slug'] ?? Str::slug($data['title']);

        if ($data['is_published'] ?? false) {
            $data['published_at'] = $data['published_at'] ?? now();
        }

        $post = $this->repository->create($data);

        return response()->json(['data' => $post->load(['category', 'author'])], 201);
    }

    public function show(BlogPost $blog): JsonResponse
    {
        return response()->json(['data' => $blog->load(['category', 'author'])]);
    }

    public function update(UpdateBlogPostRequest $request, BlogPost $blog): JsonResponse
    {
        $data = $request->validated();

        if (isset($data['title']) && ! isset($data['slug'])) {
            $data['slug'] = Str::slug($data['title']);
        }

        if (($data['is_published'] ?? $blog->is_published) && ! $blog->published_at) {
            $data['published_at'] = $data['published_at'] ?? now();
        }

        $post = $this->repository->update($blog, $data);

        return response()->json(['data' => $post->load(['category', 'author'])]);
    }

    public function destroy(BlogPost $blog): JsonResponse
    {
        $this->repository->delete($blog);

        return response()->json(['message' => 'Blog post deleted successfully.']);
    }
}
