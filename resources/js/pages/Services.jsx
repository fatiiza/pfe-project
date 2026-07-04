import { Link } from 'react-router-dom';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import ServiceCard from '../components/ui/ServiceCard';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function Services() {
    const { data: services, loading } = useApi(() => publicApi.getServices());

    return (
        <>
            <SEO title="Services" description="Explore our comprehensive range of business consulting and technology services." />
            <PageHero
                title="Our Services"
                subtitle="Comprehensive solutions for every stage of your business journey"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Services' }]}
            />

            <section className="section-padding">
                <div className="container">
                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="row g-4">
                            {(services || []).map((service, i) => (
                                <div key={service.id || service.slug} className="col-md-6 col-lg-4">
                                    <ServiceCard service={service} index={i} />
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="text-center mt-5 pt-4">
                        <div className="cta-section">
                            <h2 className="mb-3">Need a Custom Solution?</h2>
                            <p className="mb-4">Let&apos;s discuss how we can tailor our services to your unique needs.</p>
                            <Link to="/request-service" className="btn btn-ibs-light">
                                Request a Service <i className="bi bi-arrow-right ms-2" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
