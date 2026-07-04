<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Public\ContactRequest;
use App\Models\Contact;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    public function store(ContactRequest $request): JsonResponse
    {
        $contact = Contact::query()->create([
            ...$request->validated(),
            'ip' => $request->ip(),
            'browser' => $request->userAgent(),
        ]);

        return response()->json([
            'message' => 'Thank you for contacting us. We will get back to you soon.',
            'data' => ['id' => $contact->id],
        ], 201);
    }
}
