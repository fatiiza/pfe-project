import { Link } from 'react-router-dom';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';

export default function Privacy() {
    return (
        <>
            <SEO title="Privacy Policy" description="Privacy Policy for Infinity Business Solutions." />
            <PageHero
                title="Privacy Policy"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Privacy Policy' }]}
            />

            <section className="section-padding">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <p className="text-muted mb-4">Last updated: June 1, 2026</p>

                            <h4 className="mb-3">1. Information We Collect</h4>
                            <p className="text-muted mb-4">
                                We collect information you provide directly, including name, email, phone number, company details,
                                and project information when you fill out forms on our website. We also collect usage data
                                through cookies and analytics tools to improve our services.
                            </p>

                            <h4 className="mb-3">2. How We Use Your Information</h4>
                            <p className="text-muted mb-4">
                                Your information is used to respond to inquiries, provide services, send newsletters (with your consent),
                                improve our website, and comply with legal obligations. We never sell your personal data to third parties.
                            </p>

                            <h4 className="mb-3">3. Data Security</h4>
                            <p className="text-muted mb-4">
                                We implement industry-standard security measures including encryption, secure servers, and access controls
                                to protect your personal information from unauthorized access, alteration, or disclosure.
                            </p>

                            <h4 className="mb-3">4. Your Rights</h4>
                            <p className="text-muted mb-4">
                                You have the right to access, correct, or delete your personal data. You may also opt out of marketing
                                communications at any time. Contact us at hello@infinitybs.com to exercise these rights.
                            </p>

                            <h4 className="mb-3">5. Contact</h4>
                            <p className="text-muted">
                                For privacy-related questions, please contact us at{' '}
                                <Link to="/contact" style={{ color: 'var(--ibs-primary)' }}>our contact page</Link>.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
