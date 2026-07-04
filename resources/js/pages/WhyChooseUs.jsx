import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import StatCounter from '../components/ui/StatCounter';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';
import { whyChooseUs } from '../data/staticContent';

export default function WhyChooseUs() {
    const { data: stats } = useApi(() => publicApi.getStats());

    return (
        <>
            <SEO title="Why Choose Us" description="Discover why leading companies trust Infinity Business Solutions." />
            <PageHero
                title="Why Choose Us"
                subtitle="The partner you need for lasting success"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Why Choose Us' }]}
            />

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

            <section className="section-padding">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-label">Our Advantages</span>
                        <h2 className="section-title">What Sets Us Apart</h2>
                    </div>
                    <div className="row g-4">
                        {whyChooseUs.map((item, i) => (
                            <div key={item.title} className="col-md-6 col-lg-4">
                                <motion.div
                                    className="service-card h-100"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <div className="service-icon">
                                        <i className={`bi ${item.icon}`} />
                                    </div>
                                    <h4>{item.title}</h4>
                                    <p className="text-muted mb-0">{item.description}</p>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-padding bg-light-section">
                <div className="container text-center">
                    <div className="cta-section">
                        <h2 className="mb-3">Ready to Experience the Difference?</h2>
                        <p className="mb-4">Join 150+ companies that trust us with their digital transformation.</p>
                        <Link to="/book-consultation" className="btn btn-ibs-light me-2">
                            Book a Consultation
                        </Link>
                        <Link to="/contact" className="btn btn-ibs-outline border-white text-white">
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
