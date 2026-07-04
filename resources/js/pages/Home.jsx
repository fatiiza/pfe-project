import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import SEO from '../components/layout/SEO';
import ServiceCard from '../components/ui/ServiceCard';
import ProjectCard from '../components/ui/ProjectCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import StatCounter from '../components/ui/StatCounter';
import NewsletterForm from '../components/ui/NewsletterForm';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function Home() {
    const { t } = useTranslation();
    const { data: services, loading: servicesLoading } = useApi(() => publicApi.getServices());
    const { data: stats } = useApi(() => publicApi.getStats());
    const { data: projects } = useApi(() => publicApi.getPortfolio());
    const { data: testimonials } = useApi(() => publicApi.getTestimonials());
    const { data: partners } = useApi(() => publicApi.getPartners());
    const { data: blogPosts } = useApi(() => publicApi.getBlogPosts());

    const featuredServices = services?.slice(0, 6) || [];
    const featuredProjects = projects?.slice(0, 3) || [];
    const featuredTestimonials = testimonials?.slice(0, 3) || [];
    const latestNews = blogPosts?.slice(0, 3) || [];

    return (
        <>
            <SEO
                title="Home"
                description="Infinity Business Solutions — premium business consulting, technology, and digital transformation services."
            />

            {/* Hero */}
            <section className="hero-section">
                <div className="hero-shapes">
                    <div className="hero-shape hero-shape-1" />
                    <div className="hero-shape hero-shape-2" />
                    <div className="hero-shape hero-shape-3" />
                </div>
                <div className="container hero-content">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="hero-badge">
                                    <span className="pulse-dot" />
                                    {t('home.trustedBy')}
                                </div>
                                <h1 style={{ fontWeight: 800, fontSize: 'clamp(2.5rem, 5vw, 4rem)', letterSpacing: '-0.03em' }}>
                                    {t('home.heroTitle').split(' ').slice(0, -1).join(' ')}{' '}
                                    <span className="text-gradient">{t('home.heroTitle').split(' ').pop()}</span>
                                </h1>
                                <p className="hero-subtitle">
                                    {t('home.heroSubtitle')}
                                </p>
                                <div className="d-flex flex-wrap gap-3">
                                    <Link to="/request-service" className="btn btn-ibs-primary">
                                        {t('home.requestService')} <i className="bi bi-arrow-right ms-2" />
                                    </Link>
                                    <Link to="/book-consultation" className="btn btn-ibs-light">
                                        {t('home.bookConsultation')}
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                        <div className="col-lg-5 d-none d-lg-block">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="glass-card p-4 mt-4"
                                style={{ border: '1px solid var(--ibs-glass-border)', background: 'var(--ibs-glass-bg)', borderRadius: 'var(--ibs-radius)' }}
                            >
                                <div className="row g-3 text-center text-dark">
                                    <div className="col-6">
                                        <div className="fs-2 fw-bold text-gradient">500+</div>
                                        <small className="text-muted fw-semibold">Projects</small>
                                    </div>
                                    <div className="col-6">
                                        <div className="fs-2 fw-bold text-gradient">98%</div>
                                        <small className="text-muted fw-semibold">Satisfaction</small>
                                    </div>
                                    <div className="col-6">
                                        <div className="fs-2 fw-bold text-gradient">12+</div>
                                        <small className="text-muted fw-semibold">Years</small>
                                    </div>
                                    <div className="col-6">
                                        <div className="fs-2 fw-bold text-gradient">50+</div>
                                        <small className="text-muted fw-semibold">Experts</small>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="section-padding-sm bg-light-section">
                <div className="container">
                    <div className="row">
                        {(stats || []).map((stat, i) => (
                            <div key={stat.label} className="col-6 col-lg-3">
                                <StatCounter stat={stat} index={i} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="section-padding">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-label">{t('nav.services')}</span>
                        <h2 className="section-title">{t('home.servicesTitle')}</h2>
                        <p className="section-subtitle mx-auto">
                            {t('home.servicesSubtitle')}
                        </p>
                    </div>
                    {servicesLoading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="row g-4">
                            {featuredServices.map((service, i) => (
                                <div key={service.id || service.slug} className="col-md-6 col-lg-4">
                                    <ServiceCard service={service} index={i} />
                                </div>
                            ))}
                        </div>
                    )}
                    <div className="text-center mt-5">
                        <Link to="/services" className="btn btn-ibs-outline">
                            {t('home.viewAllServices')} <i className="bi bi-arrow-right ms-2" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Partners */}
            <section className="section-padding-sm bg-light-section">
                <div className="container">
                    <div className="text-center mb-4">
                        <span className="section-label">{t('home.trustedBy')}</span>
                        <h2 className="section-title" style={{ fontSize: '1.75rem' }}>We Work With Industry Leaders</h2>
                    </div>
                    <div className="row g-3 justify-content-center">
                        {(partners || []).map((partner, i) => (
                            <div key={partner.id || i} className="col-6 col-md-4 col-lg-2">
                                <motion.div
                                    className="partner-logo"
                                    whileHover={{ scale: 1.05, y: -2 }}
                                    style={{ borderRadius: 'var(--ibs-radius-sm)', border: '1px solid var(--ibs-glass-border)' }}
                                >
                                    {partner.name}
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="section-padding">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-label">{t('nav.portfolio')}</span>
                        <h2 className="section-title">{t('home.recentProjects')}</h2>
                        <p className="section-subtitle mx-auto">
                            Discover how we&apos;ve helped businesses achieve remarkable results.
                        </p>
                    </div>
                    <div className="row g-4">
                        {featuredProjects.map((project, i) => (
                            <div key={project.id} className="col-md-6 col-lg-4">
                                <ProjectCard project={project} index={i} />
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-5">
                        <Link to="/portfolio" className="btn btn-ibs-outline">
                            {t('home.viewAllProjects')} <i className="bi bi-arrow-right ms-2" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-padding bg-dark-section">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-label" style={{ color: 'var(--ibs-accent)' }}>{t('home.testimonials')}</span>
                        <h2 className="section-title text-white">What Our Clients Say</h2>
                    </div>
                    <div className="row g-4">
                        {featuredTestimonials.map((t, i) => (
                            <div key={t.id} className="col-md-6 col-lg-4">
                                <TestimonialCard testimonial={t} index={i} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Latest News */}
            <section className="section-padding">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-label">{t('nav.blog')}</span>
                        <h2 className="section-title">Latest News & Articles</h2>
                    </div>
                    <div className="row g-4">
                        {latestNews.map((post, i) => (
                            <div key={post.id} className="col-md-6 col-lg-4">
                                <motion.div
                                    className="blog-card"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    style={{ borderRadius: 'var(--ibs-radius)', border: '1px solid var(--ibs-glass-border)' }}
                                >
                                    <div className="blog-image" style={{ background: 'var(--ibs-gradient)' }}>
                                        <i className={`bi ${post.icon || 'bi-newspaper'}`} />
                                    </div>
                                    <div className="blog-body">
                                        <div className="blog-meta">
                                            {post.category} &bull; {new Date(post.published_at).toLocaleDateString()}
                                        </div>
                                        <h5>{post.title}</h5>
                                        <p className="text-muted small">{post.excerpt}</p>
                                        <Link to={`/blog/${post.slug}`} className="fw-semibold" style={{ color: 'var(--ibs-primary)' }}>
                                            Read More <i className="bi bi-arrow-right" />
                                        </Link>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter CTA */}
            <section className="section-padding bg-light-section">
                <div className="container">
                    <motion.div 
                        className="cta-section text-center p-5 card-saas"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6 }}
                        style={{ background: '#fff', border: '1px solid var(--ibs-glass-border)', borderRadius: 'var(--ibs-radius)', boxShadow: 'var(--ibs-glass-shadow)' }}
                    >
                        <h2 className="mb-3 text-gradient">{t('home.ctaTitle')}</h2>
                        <p className="mb-4 mx-auto text-muted" style={{ maxWidth: '500px' }}>
                            {t('home.ctaSubtitle')}
                        </p>
                        <div className="mx-auto" style={{ maxWidth: '480px' }}>
                            <NewsletterForm dark />
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
