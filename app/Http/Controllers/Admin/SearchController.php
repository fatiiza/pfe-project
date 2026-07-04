<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\Client;
use App\Models\ServiceRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SearchController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $request->validate(['q' => ['required', 'string', 'min:2']]);

        $query = $request->q;

        $clients = Client::query()
            ->where('first_name', 'like', "%{$query}%")
            ->orWhere('last_name', 'like', "%{$query}%")
            ->orWhere('email', 'like', "%{$query}%")
            ->limit(5)
            ->get(['id', 'first_name', 'last_name', 'email']);

        $requests = ServiceRequest::query()
            ->where('request_id', 'like', "%{$query}%")
            ->orWhere('description', 'like', "%{$query}%")
            ->with('client:id,first_name,last_name')
            ->limit(5)
            ->get(['id', 'request_id', 'status', 'client_id']);

        $posts = BlogPost::query()
            ->where('title', 'like', "%{$query}%")
            ->limit(5)
            ->get(['id', 'title', 'slug']);

        return response()->json([
            'clients' => $clients,
            'requests' => $requests,
            'blog_posts' => $posts,
        ]);
    }
}
