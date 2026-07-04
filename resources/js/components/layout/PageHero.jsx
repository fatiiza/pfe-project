import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function PageHero({ title, subtitle, breadcrumbs = [] }) {
    return (
        <section className="page-hero">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1>{title}</h1>
                    {subtitle && <p className="text-white-50 fs-5 mt-2 mb-0">{subtitle}</p>}
                    {breadcrumbs.length > 0 && (
                        <nav className="breadcrumb-nav">
                            {breadcrumbs.map((crumb, i) => (
                                <span key={crumb.label}>
                                    {crumb.to ? (
                                        <Link to={crumb.to}>{crumb.label}</Link>
                                    ) : (
                                        <span className="active">{crumb.label}</span>
                                    )}
                                    {i < breadcrumbs.length - 1 && <span className="mx-2">/</span>}
                                </span>
                            ))}
                        </nav>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
