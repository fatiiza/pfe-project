<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $testimonials = Testimonial::query()
            ->when($request->search, fn ($q) => $q->where('client_name', 'like', "%{$request->search}%"))
            ->orderBy('sort_order')
            ->paginate($request->integer('per_page', 15));

        return response()->json($testimonials);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'client_name' => ['required', 'string', 'max:255'],
            'client_title' => ['nullable', 'string', 'max:255'],
            'company' => ['nullable', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'rating' => ['integer', 'min:1', 'max:5'],
            'avatar' => ['nullable', 'string'],
            'is_featured' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $testimonial = Testimonial::query()->create($data);
        return response()->json(['data' => $testimonial], 201);
    }

    public function show(Testimonial $testimonial): JsonResponse
    {
        return response()->json(['data' => $testimonial]);
    }

    public function update(Request $request, Testimonial $testimonial): JsonResponse
    {
        $data = $request->validate([
            'client_name' => ['sometimes', 'string', 'max:255'],
            'client_title' => ['nullable', 'string', 'max:255'],
            'company' => ['nullable', 'string', 'max:255'],
            'content' => ['sometimes', 'string'],
            'rating' => ['integer', 'min:1', 'max:5'],
            'avatar' => ['nullable', 'string'],
            'is_featured' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $testimonial->update($data);
        return response()->json(['data' => $testimonial->fresh()]);
    }

    public function destroy(Testimonial $testimonial): JsonResponse
    {
        $testimonial->delete();
        return response()->json(['message' => 'Testimonial deleted.']);
    }
}
