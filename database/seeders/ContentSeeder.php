<?php

namespace Database\Seeders;

use App\Models\BlogCategory;
use App\Models\BlogPost;
use App\Models\Client;
use App\Models\Company;
use App\Models\Faq;
use App\Models\Partner;
use App\Models\PortfolioCategory;
use App\Models\PortfolioProject;
use App\Models\Service;
use App\Models\ServiceRequest;
use App\Models\Setting;
use App\Models\Tag;
use App\Models\Testimonial;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ContentSeeder extends Seeder
{
    public function run(): void
    {
        $this->seedSettings();
        $this->seedTags();
        $this->seedClientsAndRequests();
        $this->seedTestimonials();
        $this->seedFaqs();
        $this->seedBlog();
        $this->seedPortfolio();
        $this->seedPartners();
        $this->call(PageContentSeeder::class);
    }

    protected function seedSettings(): void
    {
        $settings = [
            ['key' => 'company_name', 'value' => 'Infinity Business Solutions', 'type' => 'string', 'group' => 'general'],
            ['key' => 'business_sector', 'value' => 'Business Consulting & Digital Solutions', 'type' => 'string', 'group' => 'general'],
            ['key' => 'company_age', 'value' => '3 years', 'type' => 'string', 'group' => 'general'],
            ['key' => 'company_email', 'value' => 'hello@infinitybs.com', 'type' => 'string', 'group' => 'general'],
            ['key' => 'company_phone', 'value' => '0600000000', 'type' => 'string', 'group' => 'general'],
            ['key' => 'company_address', 'value' => 'N°20 Rue 739 Taghzout 2, Tarrast, Inezgane, Morocco', 'type' => 'string', 'group' => 'general'],
            ['key' => 'secondary_office', 'value' => 'Casablanca', 'type' => 'string', 'group' => 'general'],
            ['key' => 'company_ice', 'value' => '003460416000041', 'type' => 'string', 'group' => 'legal'],
            ['key' => 'company_if', 'value' => '65926629', 'type' => 'string', 'group' => 'legal'],
            ['key' => 'company_rc', 'value' => 'INZEGANE 30891', 'type' => 'string', 'group' => 'legal'],
            ['key' => 'social_facebook', 'value' => 'https://facebook.com/infinitybs', 'type' => 'url', 'group' => 'social'],
            ['key' => 'social_twitter', 'value' => 'https://twitter.com/infinitybs', 'type' => 'url', 'group' => 'social'],
            ['key' => 'social_linkedin', 'value' => 'https://linkedin.com/company/infinitybs', 'type' => 'url', 'group' => 'social'],
            ['key' => 'social_instagram', 'value' => 'https://instagram.com/infinitybs', 'type' => 'url', 'group' => 'social'],
        ];

        foreach ($settings as $setting) {
            Setting::query()->updateOrCreate(['key' => $setting['key']], $setting);
        }
    }

    protected function seedTags(): void
    {
        foreach (['Enterprise', 'Startup', 'VIP', 'Referral', 'International'] as $tag) {
            Tag::query()->firstOrCreate(['slug' => Str::slug($tag)], ['name' => $tag, 'color' => '#3B82F6']);
        }
    }

    protected function seedClientsAndRequests(): void
    {
        $clients = [
            ['first_name' => 'John', 'last_name' => 'Smith', 'email' => 'john.smith@techcorp.com', 'phone' => '+1-555-0201', 'country' => 'USA', 'city' => 'New York', 'status' => 'active', 'priority' => 'high', 'company' => ['name' => 'TechCorp Inc.', 'sector' => 'Technology', 'size' => 'large']],
            ['first_name' => 'Sarah', 'last_name' => 'Johnson', 'email' => 'sarah.j@greenleaf.com', 'phone' => '+1-555-0202', 'country' => 'USA', 'city' => 'Chicago', 'status' => 'prospect', 'priority' => 'medium', 'company' => ['name' => 'GreenLeaf Retail', 'sector' => 'Retail', 'size' => 'medium']],
            ['first_name' => 'Ahmed', 'last_name' => 'Hassan', 'email' => 'ahmed@globaltrade.ae', 'phone' => '+971-50-1234567', 'country' => 'UAE', 'city' => 'Dubai', 'status' => 'active', 'priority' => 'urgent', 'company' => ['name' => 'Global Trade LLC', 'sector' => 'Logistics', 'size' => 'enterprise']],
            ['first_name' => 'Emily', 'last_name' => 'Chen', 'email' => 'emily.chen@startup.io', 'phone' => '+1-555-0204', 'country' => 'USA', 'city' => 'San Francisco', 'status' => 'prospect', 'priority' => 'low', 'company' => ['name' => 'Startup.io', 'sector' => 'SaaS', 'size' => 'startup']],
        ];

        $services = Service::query()->pluck('id')->toArray();
        $statuses = ['pending', 'accepted', 'completed', 'pending'];

        foreach ($clients as $index => $clientData) {
            $companyData = $clientData['company'];
            unset($clientData['company']);

            $client = Client::query()->create($clientData);
            $company = Company::query()->create([...$companyData, 'client_id' => $client->id]);

            ServiceRequest::query()->create([
                'request_id' => sprintf('IBS-%d-%05d', now()->year, $index + 1),
                'client_id' => $client->id,
                'company_id' => $company->id,
                'service_id' => $services[$index % count($services)],
                'category' => $companyData['sector'],
                'budget' => rand(5000, 50000),
                'deadline' => now()->addMonths(2),
                'description' => "We are looking for professional {$companyData['sector']} solutions to improve our business operations.",
                'status' => $statuses[$index],
                'priority' => $clientData['priority'],
            ]);
        }
    }

    protected function seedTestimonials(): void
    {
        $testimonials = [
            ['client_name' => 'Michael Roberts', 'client_title' => 'CEO', 'company' => 'TechCorp Inc.', 'content' => 'Infinity Business Solutions transformed our digital infrastructure. Their team delivered beyond expectations.', 'rating' => 5, 'is_featured' => true, 'sort_order' => 1],
            ['client_name' => 'Lisa Wang', 'client_title' => 'Marketing Director', 'company' => 'GreenLeaf Retail', 'content' => 'Our online sales increased by 150% after implementing their digital marketing strategy.', 'rating' => 5, 'is_featured' => true, 'sort_order' => 2],
            ['client_name' => 'David Miller', 'client_title' => 'CTO', 'company' => 'FinServe Global', 'content' => 'Professional, reliable, and technically excellent. Highly recommend their cloud migration services.', 'rating' => 4, 'is_featured' => true, 'sort_order' => 3],
        ];

        foreach ($testimonials as $t) {
            Testimonial::query()->create($t);
        }
    }

    protected function seedFaqs(): void
    {
        $faqs = [
            ['question' => 'What services does Infinity Business Solutions offer?', 'answer' => 'We offer business consulting, web & mobile development, cloud solutions, digital marketing, IT support, cybersecurity, and more.', 'category' => 'general', 'sort_order' => 1],
            ['question' => 'How do I submit a service request?', 'answer' => 'You can submit a request through our website form. Our team will review it and respond within 24-48 business hours.', 'category' => 'general', 'sort_order' => 2],
            ['question' => 'Do you work with international clients?', 'answer' => 'Yes, we serve clients globally with remote collaboration tools and flexible scheduling across time zones.', 'category' => 'general', 'sort_order' => 3],
            ['question' => 'What is your pricing model?', 'answer' => 'We offer project-based, monthly retainer, and hourly billing depending on the service. Contact us for a custom quote.', 'category' => 'pricing', 'sort_order' => 4],
            ['question' => 'Do you provide post-project support?', 'answer' => 'Absolutely. We offer ongoing maintenance and support packages to ensure your solutions continue performing optimally.', 'category' => 'support', 'sort_order' => 5],
        ];

        foreach ($faqs as $faq) {
            Faq::query()->create($faq);
        }
    }

    protected function seedBlog(): void
    {
        $category = BlogCategory::query()->create([
            'name' => 'Business Insights',
            'slug' => 'business-insights',
            'description' => 'Latest trends and insights for modern businesses.',
        ]);

        $posts = [
            ['title' => '5 Digital Transformation Trends for 2026', 'excerpt' => 'Discover the key digital transformation trends shaping businesses this year.', 'content' => '<p>Digital transformation continues to accelerate across industries. In 2026, AI integration, cloud-native architectures, and data-driven decision making are at the forefront of business innovation.</p><p>Companies that embrace these trends early will gain significant competitive advantages in their markets.</p>'],
            ['title' => 'How to Choose the Right Cloud Provider', 'excerpt' => 'A comprehensive guide to selecting the best cloud platform for your business needs.', 'content' => '<p>Choosing between AWS, Azure, and Google Cloud depends on your specific requirements, existing infrastructure, and budget constraints.</p><p>Evaluate factors like compliance, scalability, support, and total cost of ownership before making your decision.</p>'],
            ['title' => 'Building a Strong Cybersecurity Posture', 'excerpt' => 'Essential cybersecurity practices every business should implement today.', 'content' => '<p>With cyber threats evolving rapidly, businesses must adopt a layered security approach including employee training, regular audits, and incident response planning.</p>'],
        ];

        foreach ($posts as $i => $post) {
            BlogPost::query()->create([
                'blog_category_id' => $category->id,
                'admin_id' => 1,
                'title' => $post['title'],
                'slug' => Str::slug($post['title']),
                'excerpt' => $post['excerpt'],
                'content' => $post['content'],
                'meta_title' => $post['title'],
                'meta_description' => $post['excerpt'],
                'is_published' => true,
                'published_at' => now()->subDays($i * 7),
            ]);
        }
    }

    protected function seedPortfolio(): void
    {
        $category = PortfolioCategory::query()->create([
            'name' => 'Web & Mobile',
            'slug' => 'web-mobile',
            'description' => 'Web and mobile application projects.',
            'sort_order' => 1,
        ]);

        $projects = [
            ['title' => 'TechCorp Enterprise Portal', 'client_name' => 'TechCorp Inc.', 'description' => 'Custom enterprise portal with real-time analytics dashboard.', 'technologies' => ['Laravel', 'Vue.js', 'AWS'], 'is_featured' => true],
            ['title' => 'GreenLeaf E-Commerce Platform', 'client_name' => 'GreenLeaf Retail', 'description' => 'Full-featured e-commerce platform with inventory management.', 'technologies' => ['React', 'Node.js', 'MongoDB'], 'is_featured' => true],
            ['title' => 'FinServe Mobile Banking App', 'client_name' => 'FinServe Global', 'description' => 'Secure mobile banking application for iOS and Android.', 'technologies' => ['Flutter', 'Firebase', 'Stripe'], 'is_featured' => false],
        ];

        foreach ($projects as $i => $project) {
            PortfolioProject::query()->create([
                'portfolio_category_id' => $category->id,
                'title' => $project['title'],
                'slug' => Str::slug($project['title']),
                'description' => $project['description'],
                'client_name' => $project['client_name'],
                'technologies' => $project['technologies'],
                'images' => [],
                'is_featured' => $project['is_featured'],
                'sort_order' => $i + 1,
            ]);
        }
    }

    protected function seedPartners(): void
    {
        foreach (['Microsoft', 'Amazon Web Services', 'Google Cloud', 'Salesforce'] as $i => $name) {
            Partner::query()->create([
                'name' => $name,
                'description' => "Certified {$name} partner.",
                'sort_order' => $i + 1,
                'is_active' => true,
            ]);
        }
    }
}
