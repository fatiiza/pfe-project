<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UpdateSettingsRequest;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;

class SettingsController extends Controller
{
    public function index(): JsonResponse
    {
        $settings = Setting::query()->orderBy('group')->orderBy('key')->get()
            ->groupBy('group');

        return response()->json(['data' => $settings]);
    }

    public function update(UpdateSettingsRequest $request): JsonResponse
    {
        foreach ($request->validated('settings') as $item) {
            Setting::setValue(
                $item['key'],
                $item['value'] ?? '',
                $item['type'] ?? 'string',
                $item['group'] ?? 'general'
            );
        }

        return response()->json(['message' => 'Settings updated successfully.']);
    }
}
