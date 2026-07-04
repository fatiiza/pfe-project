<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Models\Partner;
use App\Models\Setting;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;

class HomeController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'company' => [
                'name' => Setting::getValue('company_name', 'Infinity Business Solutions'),
                'email' => Setting::getValue('company_email'),
                'phone' => Setting::getValue('company_phone'),
                'address' => Setting::getValue('company_address'),
                'social' => [
                    'facebook' => Setting::getValue('social_facebook'),
                    'twitter' => Setting::getValue('social_twitter'),
                    'linkedin' => Setting::getValue('social_linkedin'),
                    'instagram' => Setting::getValue('social_instagram'),
                ],
            ],
            'testimonials' => Testimonial::query()->where('is_featured', true)->orderBy('sort_order')->limit(6)->get(),
            'faqs' => Faq::query()->where('is_active', true)->orderBy('sort_order')->limit(8)->get(),
            'partners' => Partner::query()->where('is_active', true)->orderBy('sort_order')->get(),
        ]);
    }
}
