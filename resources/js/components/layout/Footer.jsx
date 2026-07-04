import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
    const { t } = useTranslation();
    const year = new Date().getFullYear();

    return (
        <footer className="ibs-footer">
            <div className="footer-main">
                <div className="container">
                    <div className="row g-4">
                        {/* Brand Column */}
                        <div className="col-lg-4">
                            <div className="footer-brand mb-3">
                                <img src="/images/logo.png" alt="Infinity Business Solutions" height="45" className="mb-3" style={{ filter: 'brightness(0) invert(1)' }} />
                                <p className="footer-desc">Business Consulting &amp; Digital Solutions — Your trusted partner for digital transformation and business growth in Morocco and beyond.</p>
                            </div>
                            <div className="footer-contact">
                                <p><i className="bi bi-geo-alt me-2"></i>N°20 Rue 739 Taghzout 2, Tarrast, Inezgane, Morocco</p>
                                <p><i className="bi bi-building me-2"></i>Secondary Office: Casablanca</p>
                                <p><i className="bi bi-telephone me-2"></i><a href="tel:0600000000">0600000000</a></p>
                                <p><i className="bi bi-envelope me-2"></i><a href="mailto:hello@infinitybs.com">hello@infinitybs.com</a></p>
                            </div>
                            <div className="footer-social mt-3">
                                <a href="https://linkedin.com/company/infinitybs" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
                                <a href="https://facebook.com/infinitybs" target="_blank" rel="noreferrer" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
                                <a href="https://twitter.com/infinitybs" target="_blank" rel="noreferrer" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
                                <a href="https://instagram.com/infinitybs" target="_blank" rel="noreferrer" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                            </div>
                        </div>

                        {/* Quick Links — Company */}
                        <div className="col-6 col-lg-2">
                            <h6 className="footer-heading">{t('footer.company')}</h6>
                            <ul className="footer-links">
                                <li><Link to="/about">{t('nav.about')}</Link></li>
                                <li><Link to="/services">{t('nav.services')}</Link></li>
                                <li><Link to="/portfolio">{t('nav.portfolio')}</Link></li>
                                <li><Link to="/blog">{t('nav.blog')}</Link></li>
                                <li><Link to="/careers">Careers</Link></li>
                            </ul>
                        </div>

                        {/* Quick Links — Services */}
                        <div className="col-6 col-lg-2">
                            <h6 className="footer-heading">{t('footer.services')}</h6>
                            <ul className="footer-links">
                                <li><Link to="/services/business-consulting">{t('nav.businessConsulting')}</Link></li>
                                <li><Link to="/services/web-development">{t('nav.webDevelopment')}</Link></li>
                                <li><Link to="/services/mobile-development">{t('nav.mobileDevelopment')}</Link></li>
                                <li><Link to="/services/ai-solutions">{t('nav.aiSolutions')}</Link></li>
                                <li><Link to="/services/cloud-solutions">{t('nav.cloudSolutions')}</Link></li>
                            </ul>
                        </div>

                        {/* Newsletter + Legal */}
                        <div className="col-lg-4">
                            <h6 className="footer-heading">{t('footer.newsletter')}</h6>
                            <p className="footer-desc">{t('footer.newsletterText')}</p>
                            <form className="footer-newsletter" onSubmit={(e) => e.preventDefault()}>
                                <div className="input-group">
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder={t('footer.emailPlaceholder')}
                                        required
                                    />
                                    <button className="btn btn-ibs-primary" type="submit">
                                        {t('footer.subscribe')}
                                    </button>
                                </div>
                            </form>
                            <div className="footer-legal mt-3">
                                <small>
                                    <span>ICE: 003460416000041</span>
                                    <span className="mx-2">|</span>
                                    <span>IF: 65926629</span>
                                    <span className="mx-2">|</span>
                                    <span>RC: INZEGANE 30891</span>
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom Bar */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <p className="mb-0">
                                &copy; {year} Infinity Business Solutions. {t('footer.allRightsReserved')}
                            </p>
                        </div>
                        <div className="col-md-6 text-md-end mt-2 mt-md-0">
                            <Link to="/privacy" className="me-3">{t('footer.privacy')}</Link>
                            <Link to="/terms" className="me-3">{t('footer.terms')}</Link>
                            <Link to="/contact">{t('nav.contact')}</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
