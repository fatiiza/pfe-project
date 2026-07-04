<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FaqController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $faqs = Faq::query()
            ->when($request->search, fn ($q) => $q->where('question', 'like', "%{$request->search}%"))
            ->when($request->category, fn ($q, $c) => $q->where('category', $c))
            ->orderBy('sort_order')
            ->paginate($request->integer('per_page', 15));

        return response()->json($faqs);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'question' => ['required', 'string'],
            'answer' => ['required', 'string'],
            'category' => ['nullable', 'string', 'max:100'],
            'sort_order' => ['integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $faq = Faq::query()->create($data);
        return response()->json(['data' => $faq], 201);
    }

    public function show(Faq $faq): JsonResponse
    {
        return response()->json(['data' => $faq]);
    }

    public function update(Request $request, Faq $faq): JsonResponse
    {
        $data = $request->validate([
            'question' => ['sometimes', 'string'],
            'answer' => ['sometimes', 'string'],
            'category' => ['nullable', 'string', 'max:100'],
            'sort_order' => ['integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $faq->update($data);
        return response()->json(['data' => $faq->fresh()]);
    }

    public function destroy(Faq $faq): JsonResponse
    {
        $faq->delete();
        return response()->json(['message' => 'FAQ deleted.']);
    }
}
