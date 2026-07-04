export const companyInfo = {
    name: 'Infinity Business Solutions',
    tagline: 'Transforming Businesses Through Innovation & Excellence',
    email: 'hello@infinitybs.com',
    phone: '0600000000',
    address: 'N°20 Rue 739 Taghzout 2, Tarrast, Inezgane, Morocco',
    hours: 'Mon – Fri: 9:00 AM – 6:00 PM EST',
    social: {
        linkedin: 'https://linkedin.com/company/infinitybs',
        twitter: 'https://twitter.com/infinitybs',
        facebook: 'https://facebook.com/infinitybs',
        instagram: 'https://instagram.com/infinitybs',
    },
};

export const stats = [
    { value: 500, suffix: '+', label: 'Projects Delivered' },
    { value: 150, suffix: '+', label: 'Happy Clients' },
    { value: 12, suffix: '+', label: 'Years Experience' },
    { value: 98, suffix: '%', label: 'Client Satisfaction' },
];

export const services = [
    {
        id: 1,
        slug: 'business-consulting',
        name: 'Business Consulting',
        icon: 'bi-briefcase',
        short_description: 'Strategic guidance to optimize operations, drive growth, and achieve sustainable success.',
        description: 'Our business consulting services help organizations navigate complex challenges, identify growth opportunities, and implement strategies that deliver measurable results. We partner with leadership teams to transform vision into actionable plans.',
        benefits: ['Strategic planning & roadmaps', 'Operational efficiency audits', 'Market analysis & competitive positioning', 'Change management support', 'Performance metrics & KPIs'],
        workflow: ['Discovery & assessment', 'Strategy development', 'Implementation planning', 'Execution support', 'Review & optimization'],
        pricing: { starting_at: 5000, unit: 'project' },
    },
    {
        id: 2,
        slug: 'web-development',
        name: 'Web Development',
        icon: 'bi-code-slash',
        short_description: 'Custom web applications and platforms built with cutting-edge technologies.',
        description: 'We craft responsive, high-performance web applications tailored to your business needs. From corporate websites to complex web platforms, our development team delivers scalable solutions that engage users and drive conversions.',
        benefits: ['Responsive design', 'Performance optimization', 'SEO-friendly architecture', 'Secure & scalable code', 'Ongoing maintenance support'],
        workflow: ['Requirements gathering', 'UI/UX design', 'Development & testing', 'Deployment', 'Maintenance & updates'],
        pricing: { starting_at: 8000, unit: 'project' },
    },
    {
        id: 3,
        slug: 'mobile-development',
        name: 'Mobile Development',
        icon: 'bi-phone',
        short_description: 'Native and cross-platform mobile apps that deliver exceptional user experiences.',
        description: 'Build powerful mobile applications for iOS and Android that keep your customers connected. We specialize in both native and cross-platform development using React Native and Flutter.',
        benefits: ['iOS & Android development', 'Cross-platform solutions', 'App Store optimization', 'Push notifications', 'Analytics integration'],
        workflow: ['Concept & wireframing', 'Design & prototyping', 'Development', 'QA & testing', 'Launch & support'],
        pricing: { starting_at: 12000, unit: 'project' },
    },
    {
        id: 4,
        slug: 'branding',
        name: 'Branding & Identity',
        icon: 'bi-palette',
        short_description: 'Create a memorable brand identity that resonates with your target audience.',
        description: 'Your brand is more than a logo — it\'s the entire experience you deliver. We help you define your brand voice, visual identity, and messaging strategy to stand out in competitive markets.',
        benefits: ['Logo & visual identity', 'Brand guidelines', 'Marketing collateral', 'Brand strategy', 'Rebranding services'],
        workflow: ['Brand audit', 'Strategy workshop', 'Creative development', 'Guidelines creation', 'Rollout support'],
        pricing: { starting_at: 3500, unit: 'project' },
    },
    {
        id: 5,
        slug: 'marketing',
        name: 'Digital Marketing',
        icon: 'bi-megaphone',
        short_description: 'Data-driven marketing strategies that amplify your reach and drive conversions.',
        description: 'Maximize your digital presence with comprehensive marketing strategies. From SEO and content marketing to paid advertising and social media, we help you reach the right audience at the right time.',
        benefits: ['SEO & content marketing', 'Social media management', 'PPC & paid advertising', 'Email marketing campaigns', 'Analytics & reporting'],
        workflow: ['Market research', 'Strategy development', 'Campaign creation', 'Launch & monitor', 'Optimize & scale'],
        pricing: { starting_at: 2500, unit: 'month' },
    },
    {
        id: 6,
        slug: 'cloud-solutions',
        name: 'Cloud Solutions',
        icon: 'bi-cloud',
        short_description: 'Scalable cloud infrastructure and migration services for modern businesses.',
        description: 'Leverage the power of cloud computing with our expert migration, deployment, and management services. We work with AWS, Azure, and Google Cloud to build resilient, cost-effective infrastructure.',
        benefits: ['Cloud migration', 'Infrastructure as Code', 'DevOps & CI/CD', 'Cost optimization', '24/7 monitoring'],
        workflow: ['Assessment', 'Architecture design', 'Migration planning', 'Implementation', 'Optimization'],
        pricing: { starting_at: 6000, unit: 'project' },
    },
    {
        id: 7,
        slug: 'ai-solutions',
        name: 'AI Solutions',
        icon: 'bi-cpu',
        short_description: 'Harness artificial intelligence to automate processes and unlock insights.',
        description: 'Transform your business with AI-powered solutions. From machine learning models to intelligent automation and chatbots, we help you leverage cutting-edge AI technology for competitive advantage.',
        benefits: ['Machine learning models', 'Natural language processing', 'Predictive analytics', 'AI chatbots', 'Computer vision'],
        workflow: ['Use case identification', 'Data preparation', 'Model development', 'Integration', 'Monitoring & refinement'],
        pricing: { starting_at: 10000, unit: 'project' },
    },
    {
        id: 8,
        slug: 'automation',
        name: 'Process Automation',
        icon: 'bi-gear-wide-connected',
        short_description: 'Streamline workflows and eliminate manual tasks with intelligent automation.',
        description: 'Reduce operational costs and improve efficiency with custom automation solutions. We integrate tools like Zapier, custom scripts, and RPA to automate repetitive business processes.',
        benefits: ['Workflow automation', 'RPA implementation', 'API integrations', 'Document processing', 'Reporting automation'],
        workflow: ['Process mapping', 'Automation design', 'Development', 'Testing', 'Deployment & training'],
        pricing: { starting_at: 4500, unit: 'project' },
    },
    {
        id: 9,
        slug: 'software-development',
        name: 'Software Development',
        icon: 'bi-window-stack',
        short_description: 'Custom software solutions designed to solve your unique business challenges.',
        description: 'We build bespoke software applications that align perfectly with your business processes. From enterprise systems to SaaS products, our full-stack team delivers robust, maintainable software.',
        benefits: ['Custom application development', 'API development', 'Legacy system modernization', 'Microservices architecture', 'Quality assurance'],
        workflow: ['Requirements analysis', 'Architecture design', 'Agile development', 'Testing & QA', 'Deployment & support'],
        pricing: { starting_at: 15000, unit: 'project' },
    },
    {
        id: 10,
        slug: 'it-consulting',
        name: 'IT Consulting',
        icon: 'bi-shield-check',
        short_description: 'Expert IT guidance to align technology with your business objectives.',
        description: 'Navigate the complex technology landscape with confidence. Our IT consultants help you make informed decisions about infrastructure, security, software selection, and digital transformation initiatives.',
        benefits: ['IT strategy & planning', 'Security assessments', 'Vendor selection', 'Technology audits', 'Digital transformation'],
        workflow: ['Current state assessment', 'Gap analysis', 'Recommendations', 'Roadmap creation', 'Implementation oversight'],
        pricing: { starting_at: 3000, unit: 'month' },
    },
];

export const projects = [
    { id: 1, title: 'FinTech Platform Redesign', category: 'Web Development', client: 'NovaPay Inc.', description: 'Complete redesign and rebuild of a financial services platform serving 50K+ users.', icon: 'bi-bank' },
    { id: 2, title: 'Healthcare Mobile App', category: 'Mobile Development', client: 'MedCare Group', description: 'Patient management app with telehealth integration and real-time notifications.', icon: 'bi-heart-pulse' },
    { id: 3, title: 'E-Commerce Transformation', category: 'Digital Marketing', client: 'StyleHub Retail', description: '360° digital marketing campaign resulting in 180% increase in online sales.', icon: 'bi-cart' },
    { id: 4, title: 'Cloud Migration Project', category: 'Cloud Solutions', client: 'LogiTrack Corp', description: 'Migrated legacy infrastructure to AWS, reducing costs by 40%.', icon: 'bi-cloud-upload' },
    { id: 5, title: 'AI Customer Support Bot', category: 'AI Solutions', client: 'TechServe Ltd.', description: 'Intelligent chatbot handling 70% of customer inquiries automatically.', icon: 'bi-robot' },
    { id: 6, title: 'Brand Identity Overhaul', category: 'Branding', client: 'GreenLeaf Organics', description: 'Complete brand refresh including logo, guidelines, and marketing materials.', icon: 'bi-palette' },
];

export const testimonials = [
    { id: 1, name: 'Sarah Mitchell', role: 'CEO', company: 'NovaPay Inc.', content: 'Infinity Business Solutions transformed our digital presence completely. Their team delivered beyond our expectations with professionalism and expertise.', rating: 5 },
    { id: 2, name: 'James Rodriguez', role: 'CTO', company: 'MedCare Group', content: 'The mobile app they built has revolutionized how we interact with patients. Outstanding technical skills and project management.', rating: 5 },
    { id: 3, name: 'Emily Chen', role: 'Marketing Director', company: 'StyleHub Retail', content: 'Our ROI from their digital marketing strategy exceeded all projections. They truly understand data-driven growth.', rating: 5 },
    { id: 4, name: 'Michael Thompson', role: 'Founder', company: 'LogiTrack Corp', content: 'The cloud migration was seamless with zero downtime. Their IT consulting team is world-class.', rating: 5 },
    { id: 5, name: 'Lisa Anderson', role: 'Operations Manager', company: 'TechServe Ltd.', content: 'The AI chatbot solution has saved us countless hours and improved customer satisfaction scores significantly.', rating: 5 },
    { id: 6, name: 'David Park', role: 'Brand Manager', company: 'GreenLeaf Organics', content: 'Our rebrand was executed flawlessly. The new identity perfectly captures our values and resonates with customers.', rating: 5 },
];

export const partners = [
    { id: 1, name: 'Microsoft' },
    { id: 2, name: 'AWS' },
    { id: 3, name: 'Google Cloud' },
    { id: 4, name: 'Salesforce' },
    { id: 5, name: 'HubSpot' },
    { id: 6, name: 'Adobe' },
];

export const blogPosts = [
    { id: 1, slug: 'digital-transformation-2026', title: 'Digital Transformation Trends for 2026', excerpt: 'Explore the key technology trends shaping business transformation this year.', author: 'Sarah Mitchell', published_at: '2026-06-15', category: 'Technology', icon: 'bi-lightning' },
    { id: 2, slug: 'ai-business-automation', title: 'How AI is Revolutionizing Business Automation', excerpt: 'Discover how artificial intelligence is streamlining operations across industries.', author: 'James Rodriguez', published_at: '2026-06-08', category: 'AI', icon: 'bi-robot' },
    { id: 3, slug: 'cloud-migration-guide', title: 'The Complete Guide to Cloud Migration', excerpt: 'A step-by-step guide to successfully migrating your infrastructure to the cloud.', author: 'Emily Chen', published_at: '2026-05-28', category: 'Cloud', icon: 'bi-cloud' },
    { id: 4, slug: 'brand-identity-tips', title: '5 Essential Tips for Building a Strong Brand Identity', excerpt: 'Learn the fundamentals of creating a brand that stands out and builds loyalty.', author: 'Lisa Anderson', published_at: '2026-05-20', category: 'Branding', icon: 'bi-palette' },
];

export const faqs = [
    { id: 1, question: 'What industries do you serve?', answer: 'We serve clients across finance, healthcare, retail, technology, manufacturing, and more. Our solutions are tailored to each industry\'s unique challenges and regulations.' },
    { id: 2, question: 'How long does a typical project take?', answer: 'Project timelines vary based on scope and complexity. A website redesign may take 4-8 weeks, while enterprise software development can take 3-6 months. We provide detailed timelines during the discovery phase.' },
    { id: 3, question: 'Do you offer ongoing support?', answer: 'Yes, we offer comprehensive maintenance and support packages. This includes bug fixes, security updates, performance monitoring, and feature enhancements.' },
    { id: 4, question: 'What is your pricing model?', answer: 'We offer flexible pricing including fixed-price projects, monthly retainers, and hourly consulting. Contact us for a customized quote based on your specific needs.' },
    { id: 5, question: 'How do you ensure project quality?', answer: 'We follow agile methodologies with regular client check-ins, comprehensive testing protocols, and quality assurance at every stage. All deliverables go through rigorous review before deployment.' },
    { id: 6, question: 'Can you work with our existing team?', answer: 'Absolutely. We frequently collaborate with in-house teams, providing specialized expertise while integrating seamlessly with your existing workflows and tools.' },
    { id: 7, question: 'What technologies do you specialize in?', answer: 'Our tech stack includes React, Laravel, Node.js, Python, AWS, Azure, React Native, Flutter, and various AI/ML frameworks. We choose the best technology for each project.' },
    { id: 8, question: 'How do I get started?', answer: 'Simply fill out our contact form or request a service consultation. We\'ll schedule a discovery call to understand your needs and provide a tailored proposal within 48 hours.' },
];

export const industries = [
    { id: 1, name: 'Financial Services', icon: 'bi-bank', description: 'Secure, compliant solutions for banks, fintech, and insurance companies.' },
    { id: 2, name: 'Healthcare', icon: 'bi-heart-pulse', description: 'HIPAA-compliant systems for hospitals, clinics, and health tech startups.' },
    { id: 3, name: 'Retail & E-Commerce', icon: 'bi-shop', description: 'Omnichannel experiences that drive sales and customer loyalty.' },
    { id: 4, name: 'Technology', icon: 'bi-cpu', description: 'Scalable platforms and SaaS products for tech companies.' },
    { id: 5, name: 'Manufacturing', icon: 'bi-building-gear', description: 'IoT, automation, and ERP solutions for modern manufacturing.' },
    { id: 6, name: 'Education', icon: 'bi-mortarboard', description: 'Learning management systems and edtech platforms.' },
    { id: 7, name: 'Real Estate', icon: 'bi-house', description: 'Property management and real estate marketing solutions.' },
    { id: 8, name: 'Hospitality', icon: 'bi-cup-hot', description: 'Booking systems and guest experience platforms.' },
];

export const pricingPlans = [
    {
        id: 1,
        name: 'Starter',
        price: 2500,
        period: 'month',
        description: 'Perfect for small businesses starting their digital journey.',
        features: ['Basic website maintenance', 'Monthly analytics report', 'Email support', 'Social media management (2 platforms)', 'Basic SEO optimization'],
        featured: false,
    },
    {
        id: 2,
        name: 'Professional',
        price: 5000,
        period: 'month',
        description: 'Comprehensive solutions for growing businesses.',
        features: ['Full web & app development', 'Priority support', 'Advanced analytics dashboard', 'Multi-channel marketing', 'Quarterly strategy sessions', 'Cloud infrastructure management'],
        featured: true,
    },
    {
        id: 3,
        name: 'Enterprise',
        price: 10000,
        period: 'month',
        description: 'Tailored solutions for large organizations.',
        features: ['Dedicated account manager', '24/7 premium support', 'Custom software development', 'AI & automation solutions', 'Unlimited consultations', 'SLA guarantees', 'On-site training'],
        featured: false,
    },
];

export const careers = [
    { id: 1, title: 'Senior Full-Stack Developer', department: 'Engineering', location: 'Remote / New York', type: 'Full-time', description: 'Join our engineering team to build cutting-edge web applications using React and Laravel.' },
    { id: 2, title: 'Digital Marketing Strategist', department: 'Marketing', location: 'New York, NY', type: 'Full-time', description: 'Lead digital marketing campaigns for enterprise clients across multiple industries.' },
    { id: 3, title: 'UI/UX Designer', department: 'Design', location: 'Remote', type: 'Full-time', description: 'Create beautiful, intuitive interfaces for web and mobile applications.' },
    { id: 4, title: 'Business Consultant', department: 'Consulting', location: 'New York, NY', type: 'Full-time', description: 'Help clients navigate digital transformation and business strategy challenges.' },
    { id: 5, title: 'DevOps Engineer', department: 'Engineering', location: 'Remote', type: 'Contract', description: 'Manage cloud infrastructure and CI/CD pipelines for client projects.' },
];

export const whyChooseUs = [
    { icon: 'bi-award', title: 'Proven Expertise', description: 'Over 12 years of delivering exceptional results for businesses of all sizes.' },
    { icon: 'bi-people', title: 'Dedicated Team', description: 'Expert professionals committed to your success with personalized attention.' },
    { icon: 'bi-graph-up-arrow', title: 'Measurable Results', description: 'Data-driven approach ensuring every project delivers tangible ROI.' },
    { icon: 'bi-shield-check', title: 'Trusted Partner', description: '98% client satisfaction rate with long-term partnerships built on trust.' },
    { icon: 'bi-lightning', title: 'Agile Delivery', description: 'Fast, iterative development with transparent communication throughout.' },
    { icon: 'bi-globe', title: 'Global Reach', description: 'Serving clients worldwide with 24/7 support and multilingual capabilities.' },
];

export const teamMembers = [
    { name: 'Sarah Mitchell', role: 'CEO & Founder', initials: 'SM' },
    { name: 'James Rodriguez', role: 'CTO', initials: 'JR' },
    { name: 'Emily Chen', role: 'Head of Marketing', initials: 'EC' },
    { name: 'Michael Thompson', role: 'Lead Consultant', initials: 'MT' },
];

export const serviceOptions = services.map((s) => ({ value: s.slug, label: s.name }));

export const budgetOptions = [
    { value: 'under-5k', label: 'Under $5,000' },
    { value: '5k-15k', label: '$5,000 – $15,000' },
    { value: '15k-50k', label: '$15,000 – $50,000' },
    { value: '50k-100k', label: '$50,000 – $100,000' },
    { value: 'over-100k', label: 'Over $100,000' },
];

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug);

export const getBlogPostBySlug = (slug) => blogPosts.find((p) => p.slug === slug);
