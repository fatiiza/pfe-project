<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

use App\Models\PageContent;

class PageContentSeeder extends Seeder
{
    public function run(): void
    {
        $contents = [
            // Home Page
            [
                'page' => 'home',
                'section' => 'hero',
                'key' => 'hero_title',
                'value' => [
                    'en' => 'Transforming Businesses Through Innovation & Excellence',
                    'fr' => 'Transformer les entreprises grâce à l\'innovation et à l\'excellence',
                ],
            ],
            [
                'page' => 'home',
                'section' => 'hero',
                'key' => 'hero_subtitle',
                'value' => [
                    'en' => 'We help modern businesses navigate digital transformation with cutting-edge technology and strategic consulting.',
                    'fr' => 'Nous aidons les entreprises modernes à naviguer dans la transformation numérique grâce à des technologies de pointe et à des conseils stratégiques.',
                ],
            ],
            
            // About Page
            [
                'page' => 'about',
                'section' => 'about_us',
                'key' => 'mission_title',
                'value' => [
                    'en' => 'Our Mission',
                    'fr' => 'Notre Mission',
                ],
            ],
            [
                'page' => 'about',
                'section' => 'about_us',
                'key' => 'mission_content',
                'value' => [
                    'en' => 'To empower businesses with innovative digital solutions that drive growth, efficiency, and sustainable success in an ever-evolving technological landscape.',
                    'fr' => 'Donner aux entreprises les moyens de se développer grâce à des solutions numériques innovantes qui favorisent la croissance, l\'efficacité et le succès durable dans un paysage technologique en constante évolution.',
                ],
            ],
            [
                'page' => 'about',
                'section' => 'about_us',
                'key' => 'vision_title',
                'value' => [
                    'en' => 'Our Vision',
                    'fr' => 'Notre Vision',
                ],
            ],
            [
                'page' => 'about',
                'section' => 'about_us',
                'key' => 'vision_content',
                'value' => [
                    'en' => 'To be the global partner of choice for digital transformation, recognized for our technical excellence, strategic insights, and unwavering commitment to client success.',
                    'fr' => 'Être le partenaire mondial de choix pour la transformation numérique, reconnu pour notre excellence technique, nos connaissances stratégiques et notre engagement indéfectible envers la réussite de nos clients.',
                ],
            ],
        ];

        foreach ($contents as $content) {
            PageContent::query()->updateOrCreate(
                ['page' => $content['page'], 'key' => $content['key']],
                $content
            );
        }
    }
}
