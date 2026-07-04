import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    {
        label: 'Services',
        children: [
            { to: '/services', label: 'All Services' },
            { to: '/services/business-consulting', label: 'Business Consulting' },
            { to: '/services/web-development', label: 'Web Development' },
            { to: '/services/mobile-development', label: 'Mobile Development' },
            { to: '/services/ai-solutions', label: 'AI Solutions' },
            { to: '/services/cloud-solutions', label: 'Cloud Solutions' },
        ],
    },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/industries', label: 'Industries' },
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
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
                    Infinity<span>BS</span>
                </Link>

                <button
                    className="navbar-toggler border-0"
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                >
                    <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'} text-white fs-4`} />
                </button>

                <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
                    <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-1">
                        {navLinks.map((link) =>
                            link.children ? (
                                <li key={link.label} className="nav-item dropdown">
                                    <a
                                        className="nav-link dropdown-toggle"
                                        href="#"
                                        role="button"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        {link.label}
                                    </a>
                                    <ul className="dropdown-menu">
                                        {link.children.map((child) => (
                                            <li key={child.to}>
                                                <Link className="dropdown-item" to={child.to}>
                                                    {child.label}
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
                                        {link.label}
                                    </Link>
                                </li>
                            )
                        )}
                        <li className="nav-item ms-lg-2 mt-3 mt-lg-0">
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Link to="/request-service" className="btn btn-ibs-primary btn-sm">
                                    Get Started
                                </Link>
                            </motion.div>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}
