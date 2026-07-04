<?php

use App\Http\Controllers\SeoController;
use Illuminate\Support\Facades\Route;

Route::get('/robots.txt', [SeoController::class, 'robots']);
Route::get('/sitemap.xml', [SeoController::class, 'sitemap']);

Route::view('/{any?}', 'app')->where('any', '^(?!api|up|robots\.txt|sitemap\.xml).*$');
