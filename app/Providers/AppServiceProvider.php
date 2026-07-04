<?php

namespace App\Providers;

use App\Models\BlogPost;
use App\Models\PortfolioProject;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        RateLimiter::for('public-forms', function (Request $request) {
            return Limit::perMinute(5)->by($request->ip());
        });

        Route::bind('blog', fn (string $value) => BlogPost::query()->where(
            is_numeric($value) ? 'id' : 'slug',
            $value
        )->firstOrFail());

        Route::bind('portfolio', fn (string $value) => PortfolioProject::query()->where(
            is_numeric($value) ? 'id' : 'slug',
            $value
        )->firstOrFail());
    }
}
