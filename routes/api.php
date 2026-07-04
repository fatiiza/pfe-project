<?php

use App\Http\Controllers\Admin\BlogAdminController;
use App\Http\Controllers\Admin\ClientController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\MeetingController;
use App\Http\Controllers\Admin\NotificationController;
use App\Http\Controllers\Admin\PaymentController;
use App\Http\Controllers\Admin\PortfolioAdminController;
use App\Http\Controllers\Admin\RequestController;
use App\Http\Controllers\Admin\SearchController;
use App\Http\Controllers\Admin\SettingsController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BlogController;
use App\Http\Controllers\Api\ContactController;
use App\Http\Controllers\Api\HomeController;
use App\Http\Controllers\Api\NewsletterController;
use App\Http\Controllers\Api\PortfolioController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\ServiceRequestController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::prefix('public')->group(function () {
        Route::get('home', [HomeController::class, 'index']);

        Route::get('services', [ServiceController::class, 'index']);
        Route::get('services/{slug}', [ServiceController::class, 'show']);

        Route::get('portfolio', [PortfolioController::class, 'index']);
        Route::get('portfolio/featured', [PortfolioController::class, 'featured']);
        Route::get('portfolio/{slug}', [PortfolioController::class, 'show']);

        Route::get('blog', [BlogController::class, 'index']);
        Route::get('blog/categories', [BlogController::class, 'categories']);
        Route::get('blog/{slug}', [BlogController::class, 'show']);

        Route::middleware('throttle:public-forms')->group(function () {
            Route::post('contact', [ContactController::class, 'store']);
            Route::post('newsletter/subscribe', [NewsletterController::class, 'subscribe']);
            Route::post('service-requests', [ServiceRequestController::class, 'store']);
        });
    });

    Route::prefix('admin')->group(function () {
        Route::post('login', [AuthController::class, 'login']);
        Route::post('forgot-password', [AuthController::class, 'forgotPassword']);
        Route::post('reset-password', [AuthController::class, 'resetPassword']);

        Route::middleware(['auth:sanctum', 'admin.active'])->group(function () {
            Route::post('logout', [AuthController::class, 'logout']);
            Route::get('me', [AuthController::class, 'me']);

            Route::get('dashboard', [DashboardController::class, 'index']);
            Route::get('search', [SearchController::class, 'index']);

            Route::apiResource('clients', ClientController::class);
            Route::get('clients-export', [ClientController::class, 'export']);

            Route::get('requests', [RequestController::class, 'index']);
            Route::get('requests-export', [RequestController::class, 'export']);
            Route::get('requests/{serviceRequest}', [RequestController::class, 'show']);
            Route::patch('requests/{serviceRequest}/status', [RequestController::class, 'updateStatus']);

            Route::apiResource('payments', PaymentController::class)->only(['index', 'store', 'show']);
            Route::post('payments/{payment}/record', [PaymentController::class, 'recordPayment']);
            Route::post('payments/{payment}/invoice', [PaymentController::class, 'generateInvoice']);

            Route::apiResource('meetings', MeetingController::class);

            Route::get('notifications', [NotificationController::class, 'index']);
            Route::get('notifications/unread-count', [NotificationController::class, 'unreadCount']);
            Route::patch('notifications/{notification}/read', [NotificationController::class, 'markAsRead']);
            Route::patch('notifications/read-all', [NotificationController::class, 'markAllAsRead']);

            Route::apiResource('blog', BlogAdminController::class);

            Route::get('portfolio/categories', [PortfolioAdminController::class, 'categories']);
            Route::apiResource('portfolio', PortfolioAdminController::class);

            Route::get('settings', [SettingsController::class, 'index']);
            Route::put('settings', [SettingsController::class, 'update']);

            Route::post('upload', [\App\Http\Controllers\Admin\UploadController::class, 'store']);
            Route::delete('upload', [\App\Http\Controllers\Admin\UploadController::class, 'destroy']);

            Route::apiResource('testimonials', \App\Http\Controllers\Admin\TestimonialController::class);
            Route::apiResource('faqs', \App\Http\Controllers\Admin\FaqController::class);
        });
    });
});
