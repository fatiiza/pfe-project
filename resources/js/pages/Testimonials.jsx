import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import TestimonialCard from '../components/ui/TestimonialCard';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function Testimonials() {
    const { data: testimonials, loading } = useApi(() => publicApi.getTestimonials());

    return (
        <>
            <SEO title="Testimonials" description="Read what our clients say about working with Infinity Business Solutions." />
            <PageHero
                title="Client Testimonials"
                subtitle="Real stories from real partners"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Testimonials' }]}
            />

            <section className="section-padding">
                <div className="container">
                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="row g-4">
                            {(testimonials || []).map((t, i) => (
                                <div key={t.id} className="col-md-6 col-lg-4">
                                    <TestimonialCard testimonial={t} index={i} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
