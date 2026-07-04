import { Link } from 'react-router-dom';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';

export default function Terms() {
    return (
        <>
            <SEO title="Terms of Service" description="Terms of Service for Infinity Business Solutions." />
            <PageHero
                title="Terms of Service"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Terms of Service' }]}
            />

            <section className="section-padding">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <p className="text-muted mb-4">Last updated: June 1, 2026</p>

                            <h4 className="mb-3">1. Acceptance of Terms</h4>
                            <p className="text-muted mb-4">
                                By accessing and using the Infinity Business Solutions website and services, you agree to be bound
                                by these Terms of Service. If you do not agree, please do not use our services.
                            </p>

                            <h4 className="mb-3">2. Services</h4>
                            <p className="text-muted mb-4">
                                We provide business consulting, technology development, and digital marketing services.
                                Specific terms for each engagement are outlined in individual service agreements and proposals.
                            </p>

                            <h4 className="mb-3">3. Intellectual Property</h4>
                            <p className="text-muted mb-4">
                                All content on this website, including text, graphics, logos, and software, is the property of
                                Infinity Business Solutions and protected by intellectual property laws. Client deliverables are
                                governed by individual project agreements.
                            </p>

                            <h4 className="mb-3">4. Limitation of Liability</h4>
                            <p className="text-muted mb-4">
                                Infinity Business Solutions shall not be liable for any indirect, incidental, or consequential damages
                                arising from the use of our website or services. Our total liability is limited to the amount paid
                                for the specific service in question.
                            </p>

                            <h4 className="mb-3">5. Governing Law</h4>
                            <p className="text-muted">
                                These terms are governed by the laws of the State of New York. For questions about these terms,
                                please visit our <Link to="/contact" style={{ color: 'var(--ibs-primary)' }}>contact page</Link>.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
