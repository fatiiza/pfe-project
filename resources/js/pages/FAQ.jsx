import { Link } from 'react-router-dom';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import FAQAccordion from '../components/ui/FAQAccordion';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function FAQ() {
    const { data: faqs, loading } = useApi(() => publicApi.getFaqs());

    return (
        <>
            <SEO title="FAQ" description="Frequently asked questions about our services and process." />
            <PageHero
                title="Frequently Asked Questions"
                subtitle="Everything you need to know"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'FAQ' }]}
            />

            <section className="section-padding">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            {loading ? (
                                <LoadingSpinner />
                            ) : (
                                <FAQAccordion faqs={faqs || []} />
                            )}
                            <div className="text-center mt-5">
                                <p className="text-muted">Still have questions?</p>
                                <Link to="/contact" className="btn btn-ibs-primary">
                                    Contact Us
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
