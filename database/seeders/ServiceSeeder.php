<?php

namespace Database\Seeders;

use App\Models\Service;
use App\Models\ServiceCategory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Business Consulting',
                'slug' => 'business-consulting',
                'description' => 'Strategic guidance to help your business grow and optimize operations.',
                'icon' => 'briefcase',
                'services' => [
                    [
                        'name' => 'Business Strategy Consulting',
                        'description' => 'Comprehensive business strategy development including market analysis, competitive positioning, and growth roadmaps tailored to your industry.',
                        'benefits' => ['Market analysis', 'Growth roadmap', 'Competitive positioning', 'ROI optimization'],
                        'workflow' => ['Discovery session', 'Analysis & research', 'Strategy presentation', 'Implementation support'],
                        'pricing' => ['starting_from' => 2500, 'currency' => 'USD', 'billing' => 'project'],
                    ],
                    [
                        'name' => 'Financial Advisory',
                        'description' => 'Expert financial planning, budgeting, and investment guidance to maximize profitability and ensure sustainable growth.',
                        'benefits' => ['Budget optimization', 'Cash flow management', 'Investment planning', 'Risk assessment'],
                        'workflow' => ['Financial audit', 'Gap analysis', 'Action plan', 'Quarterly reviews'],
                        'pricing' => ['starting_from' => 1800, 'currency' => 'USD', 'billing' => 'monthly'],
                    ],
                ],
            ],
            [
                'name' => 'Technology Solutions',
                'slug' => 'technology-solutions',
                'description' => 'Cutting-edge technology services to digitize and modernize your business.',
                'icon' => 'cpu',
                'services' => [
                    [
                        'name' => 'Web Development',
                        'description' => 'Custom web applications and responsive websites built with modern frameworks, optimized for performance and scalability.',
                        'benefits' => ['Responsive design', 'SEO optimized', 'Scalable architecture', '24/7 support'],
                        'workflow' => ['Requirements gathering', 'UI/UX design', 'Development sprints', 'Testing & deployment'],
                        'pricing' => ['starting_from' => 5000, 'currency' => 'USD', 'billing' => 'project'],
                    ],
                    [
                        'name' => 'Mobile App Development',
                        'description' => 'Native and cross-platform mobile applications for iOS and Android with seamless user experiences.',
                        'benefits' => ['Cross-platform', 'Native performance', 'App store deployment', 'Push notifications'],
                        'workflow' => ['Wireframing', 'Prototype', 'Development', 'App store launch'],
                        'pricing' => ['starting_from' => 8000, 'currency' => 'USD', 'billing' => 'project'],
                    ],
                    [
                        'name' => 'Cloud Solutions',
                        'description' => 'Cloud migration, infrastructure setup, and managed cloud services on AWS, Azure, and Google Cloud.',
                        'benefits' => ['Cost optimization', 'High availability', 'Auto-scaling', 'Disaster recovery'],
                        'workflow' => ['Assessment', 'Migration plan', 'Implementation', 'Monitoring setup'],
                        'pricing' => ['starting_from' => 3500, 'currency' => 'USD', 'billing' => 'project'],
                    ],
                    [
                        'name' => 'ERP Implementation',
                        'description' => 'End-to-end ERP system selection, customization, and implementation to streamline your business processes.',
                        'benefits' => ['Process automation', 'Real-time reporting', 'Inventory management', 'Integration support'],
                        'workflow' => ['Needs analysis', 'System selection', 'Configuration', 'Training & go-live'],
                        'pricing' => ['starting_from' => 15000, 'currency' => 'USD', 'billing' => 'project'],
                    ],
                    [
                        'name' => 'CRM Solutions',
                        'description' => 'Customer relationship management setup and customization to improve sales pipelines and customer retention.',
                        'benefits' => ['Sales automation', 'Lead tracking', 'Customer insights', 'Email integration'],
                        'workflow' => ['CRM audit', 'Customization', 'Data migration', 'Team training'],
                        'pricing' => ['starting_from' => 4000, 'currency' => 'USD', 'billing' => 'project'],
                    ],
                ],
            ],
            [
                'name' => 'Digital Marketing',
                'slug' => 'digital-marketing',
                'description' => 'Data-driven marketing strategies to boost your online presence and drive conversions.',
                'icon' => 'megaphone',
                'services' => [
                    [
                        'name' => 'Digital Marketing',
                        'description' => 'Full-service digital marketing including social media, content marketing, PPC campaigns, and email marketing.',
                        'benefits' => ['Multi-channel campaigns', 'Analytics dashboard', 'A/B testing', 'Monthly reports'],
                        'workflow' => ['Audit', 'Strategy', 'Campaign launch', 'Optimization'],
                        'pricing' => ['starting_from' => 1500, 'currency' => 'USD', 'billing' => 'monthly'],
                    ],
                    [
                        'name' => 'SEO Optimization',
                        'description' => 'Search engine optimization services to improve organic rankings, drive traffic, and increase visibility.',
                        'benefits' => ['Keyword research', 'On-page SEO', 'Link building', 'Performance tracking'],
                        'workflow' => ['Site audit', 'Keyword strategy', 'On-page optimization', 'Monthly reporting'],
                        'pricing' => ['starting_from' => 1200, 'currency' => 'USD', 'billing' => 'monthly'],
                    ],
                    [
                        'name' => 'UI/UX Design',
                        'description' => 'User-centered design services creating intuitive interfaces and exceptional user experiences.',
                        'benefits' => ['User research', 'Wireframes', 'Prototypes', 'Design systems'],
                        'workflow' => ['Research', 'Wireframing', 'Prototyping', 'Handoff'],
                        'pricing' => ['starting_from' => 3000, 'currency' => 'USD', 'billing' => 'project'],
                    ],
                ],
            ],
            [
                'name' => 'Support & Security',
                'slug' => 'support-security',
                'description' => 'Reliable IT support and security services to protect and maintain your infrastructure.',
                'icon' => 'shield',
                'services' => [
                    [
                        'name' => 'IT Support & Managed Services',
                        'description' => '24/7 IT support and managed services including helpdesk, monitoring, and proactive maintenance.',
                        'benefits' => ['24/7 helpdesk', 'Proactive monitoring', 'Patch management', 'SLA guarantee'],
                        'workflow' => ['Infrastructure audit', 'Onboarding', 'Monitoring setup', 'Ongoing support'],
                        'pricing' => ['starting_from' => 999, 'currency' => 'USD', 'billing' => 'monthly'],
                    ],
                    [
                        'name' => 'Cybersecurity',
                        'description' => 'Comprehensive security assessments, penetration testing, and security infrastructure implementation.',
                        'benefits' => ['Vulnerability scanning', 'Pen testing', 'Security policies', 'Incident response'],
                        'workflow' => ['Security audit', 'Risk assessment', 'Remediation', 'Continuous monitoring'],
                        'pricing' => ['starting_from' => 4500, 'currency' => 'USD', 'billing' => 'project'],
                    ],
                    [
                        'name' => 'Data Analytics',
                        'description' => 'Business intelligence and data analytics solutions to transform raw data into actionable insights.',
                        'benefits' => ['Custom dashboards', 'Predictive analytics', 'Data warehousing', 'Real-time reporting'],
                        'workflow' => ['Data assessment', 'Pipeline setup', 'Dashboard creation', 'Training'],
                        'pricing' => ['starting_from' => 5500, 'currency' => 'USD', 'billing' => 'project'],
                    ],
                ],
            ],
        ];

        $sortOrder = 0;
        foreach ($categories as $catData) {
            $services = $catData['services'];
            unset($catData['services']);

            $category = ServiceCategory::query()->create([
                ...$catData,
                'is_active' => true,
                'sort_order' => $sortOrder++,
            ]);

            $serviceOrder = 0;
            foreach ($services as $svc) {
                Service::query()->create([
                    'service_category_id' => $category->id,
                    'name' => $svc['name'],
                    'slug' => Str::slug($svc['name']),
                    'description' => $svc['description'],
                    'benefits' => $svc['benefits'],
                    'workflow' => $svc['workflow'],
                    'pricing' => $svc['pricing'],
                    'faqs' => [
                        ['question' => 'How long does the project take?', 'answer' => 'Timeline varies based on scope. We provide a detailed timeline during the discovery phase.'],
                        ['question' => 'Do you offer ongoing support?', 'answer' => 'Yes, we offer flexible support packages tailored to your needs.'],
                    ],
                    'icon' => Str::slug($svc['name']),
                    'is_active' => true,
                    'sort_order' => $serviceOrder++,
                ]);
            }
        }
    }
}
