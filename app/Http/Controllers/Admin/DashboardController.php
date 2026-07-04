<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Services\AnalyticsService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __construct(protected AnalyticsService $analyticsService)
    {
    }

    public function index(): JsonResponse
    {
        return response()->json([
            'stats' => $this->analyticsService->getDashboardStats(),
            'requests_by_status' => $this->analyticsService->getRequestsByStatus(),
            'monthly_requests' => $this->analyticsService->getMonthlyRequestTrend(),
            'monthly_revenue' => $this->analyticsService->getRevenueByMonth(),
        ]);
    }
}
