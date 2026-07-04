import { Link } from 'react-router-dom';
import { companyInfo } from '../../data/staticContent';

const footerLinks = {
    services: [
        { to: '/services/business-consulting', label: 'Business Consulting' },
        { to: '/services/web-development', label: 'Web Development' },
        { to: '/services/ai-solutions', label: 'AI Solutions' },
        { to: '/services/cloud-solutions', label: 'Cloud Solutions' },
    ],
    company: [
        { to: '/about', label: 'About Us' },
        { to: '/why-choose-us', label: 'Why Choose Us' },
        { to: '/portfolio', label: 'Portfolio' },
        { to: '/careers', label: 'Careers' },
    ],
    resources: [
        { to: '/blog', label: 'Blog' },
        { to: '/faq', label: 'FAQ' },
        { to: '/pricing', label: 'Pricing' },
        { to: '/testimonials', label: 'Testimonials' },
    ],
    legal: [
        { to: '/privacy', label: 'Privacy Policy' },
        { to: '/terms', label: 'Terms of Service' },
    ],
};

export default function Footer() {
    return (
        <footer className="ibs-footer">
            <div className="container">
                <div className="row g-4">
                    <div className="col-lg-4">
                        <div className="footer-brand mb-3">
                            Infinity<span>BS</span>
                        </div>
                        <p className="mb-3">{companyInfo.tagline}</p>
                        <div className="social-links">
                            <a href={companyInfo.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                <i className="bi bi-linkedin" />
                            </a>
                            <a href={companyInfo.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                                <i className="bi bi-twitter-x" />
                            </a>
                            <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                                <i className="bi bi-facebook" />
                            </a>
                            <a href={companyInfo.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                <i className="bi bi-instagram" />
                            </a>
                        </div>
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <h5>Services</h5>
                        {footerLinks.services.map((link) => (
                            <Link key={link.to} to={link.to}>{link.label}</Link>
                        ))}
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <h5>Company</h5>
                        {footerLinks.company.map((link) => (
                            <Link key={link.to} to={link.to}>{link.label}</Link>
                        ))}
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <h5>Resources</h5>
                        {footerLinks.resources.map((link) => (
                            <Link key={link.to} to={link.to}>{link.label}</Link>
                        ))}
                    </div>

                    <div className="col-6 col-md-3 col-lg-2">
                        <h5>Contact</h5>
                        <p className="mb-1"><i className="bi bi-envelope me-2" />{companyInfo.email}</p>
                        <p className="mb-1"><i className="bi bi-telephone me-2" />{companyInfo.phone}</p>
                        <p className="mb-0"><i className="bi bi-geo-alt me-2" />{companyInfo.address}</p>
                    </div>
                </div>

                <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
                    <span>&copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.</span>
                    <div className="d-flex gap-3">
                        {footerLinks.legal.map((link) => (
                            <Link key={link.to} to={link.to}>{link.label}</Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
