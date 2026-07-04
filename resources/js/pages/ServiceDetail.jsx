import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function ServiceDetail() {
    const { slug } = useParams();
    const { data: service, loading } = useApi(() => publicApi.getService(slug), [slug]);

    if (loading) return <LoadingSpinner minHeight="60vh" />;

    if (!service) {
        return (
            <div className="not-found-section">
                <div>
                    <h1>404</h1>
                    <h3 className="mb-4">Service Not Found</h3>
                    <Link to="/services" className="btn btn-ibs-primary">Back to Services</Link>
                </div>
            </div>
        );
    }

    return (
        <>
            <SEO title={service.name} description={service.short_description || service.description} />
            <PageHero
                title={service.name}
                subtitle={service.short_description}
                breadcrumbs={[
                    { to: '/', label: 'Home' },
                    { to: '/services', label: 'Services' },
                    { label: service.name },
                ]}
            />

            <section className="section-padding">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-8">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <h2 className="mb-4">Overview</h2>
                                <p className="text-muted fs-5 mb-5">{service.description}</p>

                                {service.benefits && (
                                    <>
                                        <h3 className="mb-3">Key Benefits</h3>
                                        <div className="row g-3 mb-5">
                                            {service.benefits.map((benefit) => (
                                                <div key={benefit} className="col-md-6">
                                                    <div className="d-flex align-items-start gap-2">
                                                        <i className="bi bi-check-circle-fill text-success mt-1" />
                                                        <span>{benefit}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}

                                {service.workflow && (
                                    <>
                                        <h3 className="mb-4">Our Process</h3>
                                        {service.workflow.map((step, i) => (
                                            <div key={step} className="timeline-item">
                                                <h6 className="mb-1">Step {i + 1}: {step}</h6>
                                            </div>
                                        ))}
                                    </>
                                )}
                            </motion.div>
                        </div>

                        <div className="col-lg-4">
                            <div className="glass-card-light p-4 sticky-top" style={{ top: '100px' }}>
                                <div className="service-icon mb-3">
                                    <i className={`bi ${service.icon}`} />
                                </div>
                                <h4>{service.name}</h4>
                                {service.pricing && (
                                    <p className="text-muted">
                                        Starting at <strong className="text-dark fs-4">${service.pricing.starting_at?.toLocaleString()}</strong>
                                        /{service.pricing.unit}
                                    </p>
                                )}
                                <Link to="/request-service" className="btn btn-ibs-primary w-100 mb-2">
                                    Request This Service
                                </Link>
                                <Link to="/book-consultation" className="btn btn-ibs-outline w-100">
                                    Book Consultation
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
