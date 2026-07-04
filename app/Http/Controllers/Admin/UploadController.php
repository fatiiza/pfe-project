<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\FileUploadService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UploadController extends Controller
{
    public function __construct(protected FileUploadService $uploadService)
    {
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'file' => ['required', 'file', 'max:10240', 'mimes:jpg,jpeg,png,gif,webp,pdf,doc,docx,mp4,mov'],
            'directory' => ['nullable', 'string', 'max:50'],
        ]);

        $url = $this->uploadService->upload(
            $request->file('file'),
            $request->input('directory', 'uploads')
        );

        return response()->json([
            'url' => $url,
            'original_name' => $request->file('file')->getClientOriginalName(),
        ], 201);
    }

    public function destroy(Request $request): JsonResponse
    {
        $request->validate(['url' => ['required', 'string']]);
        $this->uploadService->delete($request->input('url'));
        return response()->json(['message' => 'File deleted.']);
    }
}
