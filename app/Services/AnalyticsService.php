<?php

namespace App\Services;

use App\Models\Client;
use App\Models\Contact;
use App\Models\Payment;
use App\Models\ServiceRequest;
use Illuminate\Support\Facades\DB;

class AnalyticsService
{
    public function getDashboardStats(): array
    {
        return [
            'clients' => [
                'total' => Client::query()->count(),
                'active' => Client::query()->where('status', 'active')->count(),
                'prospects' => Client::query()->where('status', 'prospect')->count(),
            ],
            'requests' => [
                'total' => ServiceRequest::query()->count(),
                'pending' => ServiceRequest::query()->where('status', 'pending')->count(),
                'accepted' => ServiceRequest::query()->where('status', 'accepted')->count(),
                'completed' => ServiceRequest::query()->where('status', 'completed')->count(),
            ],
            'payments' => [
                'total_revenue' => Payment::query()->where('status', 'paid')->sum('total_price'),
                'pending_amount' => Payment::query()->whereIn('status', ['pending', 'partial'])->sum('remaining_balance'),
                'overdue' => Payment::query()->where('status', 'overdue')->count(),
            ],
            'contacts' => [
                'unread' => Contact::query()->where('is_read', false)->count(),
            ],
        ];
    }

    public function getMonthlyRequestTrend(int $months = 6): array
    {
        return ServiceRequest::query()
            ->select(
                DB::raw('DATE_FORMAT(created_at, "%Y-%m") as month'),
                DB::raw('COUNT(*) as count')
            )
            ->where('created_at', '>=', now()->subMonths($months))
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->toArray();
    }

    public function getRequestsByStatus(): array
    {
        return ServiceRequest::query()
            ->select('status', DB::raw('COUNT(*) as count'))
            ->groupBy('status')
            ->pluck('count', 'status')
            ->toArray();
    }

    public function getRevenueByMonth(int $months = 6): array
    {
        return Payment::query()
            ->select(
                DB::raw('DATE_FORMAT(payment_date, "%Y-%m") as month'),
                DB::raw('SUM(deposit) as revenue')
            )
            ->where('payment_date', '>=', now()->subMonths($months))
            ->whereIn('status', ['paid', 'partial'])
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->toArray();
    }
}
