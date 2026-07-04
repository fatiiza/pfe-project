import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../ui/LanguageSwitcher';

const navLinks = [
    { to: '/', labelKey: 'nav.home' },
    { to: '/about', labelKey: 'nav.about' },
    {
        labelKey: 'nav.services',
        children: [
            { to: '/services', labelKey: 'nav.allServices' },
            { to: '/services/business-consulting', labelKey: 'nav.businessConsulting' },
            { to: '/services/web-development', labelKey: 'nav.webDevelopment' },
            { to: '/services/mobile-development', labelKey: 'nav.mobileDevelopment' },
            { to: '/services/ai-solutions', labelKey: 'nav.aiSolutions' },
            { to: '/services/cloud-solutions', labelKey: 'nav.cloudSolutions' },
        ],
    },
    { to: '/portfolio', labelKey: 'nav.portfolio' },
    { to: '/industries', labelKey: 'nav.industries' },
    { to: '/blog', labelKey: 'nav.blog' },
    { to: '/contact', labelKey: 'nav.contact' },
];

export default function Navbar() {
    const { t } = useTranslation();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`navbar navbar-expand-lg ibs-navbar fixed-top ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <Link className="navbar-brand" to="/">
                    <img src="/images/logo.png" alt="Infinity Business Solutions" height="40" />
                </Link>

                <button
                    className="navbar-toggler border-0"
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                >
                    <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'} text-dark fs-4`} />
                </button>

                <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
                        {navLinks.map((link) =>
                            link.children ? (
                                <li key={link.labelKey} className="nav-item dropdown">
                                    <a
                                        className="nav-link dropdown-toggle"
                                        href="#"
                                        role="button"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        {t(link.labelKey)}
                                    </a>
                                    <ul className="dropdown-menu">
                                        {link.children.map((child, idx) => (
                                            <li key={child.to || idx}>
                                                <Link className="dropdown-item" to={child.to}>
                                                    {t(child.labelKey)}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </li>
                            ) : (
                                <li key={link.to} className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive(link.to) ? 'active' : ''}`}
                                        to={link.to}
                                    >
                                        {t(link.labelKey)}
                                    </Link>
                                </li>
                            )
                        )}
                        <li className="nav-item ms-lg-2 mt-3 mt-lg-0">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Link to="/request-service" className="btn btn-ibs-primary btn-sm">
                                    {t('nav.getStarted')}
                                </Link>
                            </motion.div>
                        </li>
                        <li className="nav-item ms-lg-2 mt-3 mt-lg-0 d-flex align-items-center">
                            <LanguageSwitcher />
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
