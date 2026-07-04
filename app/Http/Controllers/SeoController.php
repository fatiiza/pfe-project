<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Models\Service;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Cache;

class SeoController extends Controller
{
    public function robots(): Response
    {
        $content = "User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\n\nSitemap: ".url('/sitemap.xml');

        return response($content, 200, ['Content-Type' => 'text/plain']);
    }

    public function sitemap(): Response
    {
        $xml = Cache::remember('sitemap.xml', 3600, function () {
            $urls = [
                ['loc' => url('/'), 'priority' => '1.0'],
                ['loc' => url('/about'), 'priority' => '0.8'],
                ['loc' => url('/services'), 'priority' => '0.9'],
                ['loc' => url('/portfolio'), 'priority' => '0.8'],
                ['loc' => url('/industries'), 'priority' => '0.7'],
                ['loc' => url('/why-choose-us'), 'priority' => '0.7'],
                ['loc' => url('/pricing'), 'priority' => '0.8'],
                ['loc' => url('/testimonials'), 'priority' => '0.7'],
                ['loc' => url('/faq'), 'priority' => '0.7'],
                ['loc' => url('/blog'), 'priority' => '0.8'],
                ['loc' => url('/careers'), 'priority' => '0.7'],
                ['loc' => url('/request-service'), 'priority' => '0.9'],
                ['loc' => url('/book-consultation'), 'priority' => '0.9'],
                ['loc' => url('/contact'), 'priority' => '0.8'],
                ['loc' => url('/privacy'), 'priority' => '0.3'],
                ['loc' => url('/terms'), 'priority' => '0.3'],
            ];

            foreach (Service::query()->where('is_active', true)->pluck('slug') as $slug) {
                $urls[] = ['loc' => url("/services/{$slug}"), 'priority' => '0.8'];
            }

            foreach (BlogPost::query()->where('is_published', true)->pluck('slug') as $slug) {
                $urls[] = ['loc' => url("/blog/{$slug}"), 'priority' => '0.6'];
            }

            $body = '<?xml version="1.0" encoding="UTF-8"?>';
            $body .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

            foreach ($urls as $url) {
                $body .= '<url>';
                $body .= '<loc>'.htmlspecialchars($url['loc']).'</loc>';
                $body .= '<changefreq>weekly</changefreq>';
                $body .= '<priority>'.$url['priority'].'</priority>';
                $body .= '</url>';
            }

            $body .= '</urlset>';

            return $body;
        });

        return response($xml, 200, ['Content-Type' => 'application/xml']);
    }
}
