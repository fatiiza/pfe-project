import { motion } from 'framer-motion';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function Industries() {
    const { data: industries, loading } = useApi(() => publicApi.getIndustries());

    return (
        <>
            <SEO title="Industries" description="Industries we serve — tailored solutions for every sector." />
            <PageHero
                title="Industries We Serve"
                subtitle="Specialized expertise across diverse sectors"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Industries' }]}
            />

            <section className="section-padding">
                <div className="container">
                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="row g-4">
                            {(industries || []).map((industry, i) => (
                                <div key={industry.id || industry.name} className="col-md-6 col-lg-4">
                                    <motion.div
                                        className="service-card h-100"
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08 }}
                                    >
                                        <div className="service-icon">
                                            <i className={`bi ${industry.icon}`} />
                                        </div>
                                        <h4>{industry.name}</h4>
                                        <p className="text-muted mb-0">{industry.description}</p>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
