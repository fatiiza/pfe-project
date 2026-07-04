import { motion } from 'framer-motion';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function Careers() {
    const { data: careers, loading } = useApi(() => publicApi.getCareers());

    return (
        <>
            <SEO title="Careers" description="Join our team of innovators and help shape the future of business technology." />
            <PageHero
                title="Careers"
                subtitle="Build your future with a team that values innovation"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Careers' }]}
            />

            <section className="section-padding">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-label">Open Positions</span>
                        <h2 className="section-title">Current Opportunities</h2>
                        <p className="section-subtitle mx-auto">
                            We&apos;re always looking for talented individuals who share our passion for excellence.
                        </p>
                    </div>

                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="row justify-content-center">
                            <div className="col-lg-8">
                                {(careers || []).map((job, i) => (
                                    <motion.div
                                        key={job.id}
                                        className="career-card"
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start gap-3">
                                            <div>
                                                <h5 className="mb-2">{job.title}</h5>
                                                <div className="mb-2">
                                                    <span className="career-tag">{job.department}</span>
                                                    <span className="career-tag">{job.type}</span>
                                                </div>
                                                <p className="text-muted small mb-1">
                                                    <i className="bi bi-geo-alt me-1" />{job.location}
                                                </p>
                                                <p className="text-muted mb-0">{job.description}</p>
                                            </div>
                                            <a href={`mailto:careers@infinitybs.com?subject=Application: ${job.title}`} className="btn btn-ibs-primary btn-sm text-nowrap">
                                                Apply Now
                                            </a>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
