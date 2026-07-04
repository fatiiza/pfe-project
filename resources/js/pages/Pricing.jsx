import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function Pricing() {
    const { data: plans, loading } = useApi(() => publicApi.getPricing());

    return (
        <>
            <SEO title="Pricing" description="Flexible pricing plans designed to fit businesses of every size." />
            <PageHero
                title="Pricing Plans"
                subtitle="Transparent pricing with no hidden fees"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Pricing' }]}
            />

            <section className="section-padding">
                <div className="container">
                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="row g-4 justify-content-center align-items-stretch">
                            {(plans || []).map((plan, i) => (
                                <div key={plan.id || plan.name} className="col-md-6 col-lg-4">
                                    <motion.div
                                        className={`pricing-card ${plan.featured ? 'featured' : ''}`}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.15 }}
                                    >
                                        <h4 className="mb-1">{plan.name}</h4>
                                        <p className="text-muted small">{plan.description}</p>
                                        <div className="price my-3">
                                            ${plan.price?.toLocaleString()}
                                            <span>/{plan.period}</span>
                                        </div>
                                        <ul>
                                            {(plan.features || []).map((feature) => (
                                                <li key={feature}>
                                                    <i className="bi bi-check-lg" />{feature}
                                                </li>
                                            ))}
                                        </ul>
                                        <Link
                                            to="/request-service"
                                            className={`btn w-100 ${plan.featured ? 'btn-ibs-primary' : 'btn-ibs-outline'}`}
                                        >
                                            Get Started
                                        </Link>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                    )}

                    <p className="text-center text-muted mt-5">
                        Need a custom plan? <Link to="/contact" style={{ color: 'var(--ibs-primary)' }}>Contact us</Link> for a tailored quote.
                    </p>
                </div>
            </section>
        </>
    );
}
