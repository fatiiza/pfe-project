import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/layout/SEO';

export default function NotFound() {
    return (
        <>
            <SEO title="Page Not Found" description="The page you are looking for does not exist." />
            <section className="not-found-section">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h1>404</h1>
                    <h3 className="mb-3">Page Not Found</h3>
                    <p className="text-muted mb-4">
                        The page you&apos;re looking for doesn&apos;t exist or has been moved.
                    </p>
                    <Link to="/" className="btn btn-ibs-primary me-2">
                        Go Home
                    </Link>
                    <Link to="/contact" className="btn btn-ibs-outline">
                        Contact Us
                    </Link>
                </motion.div>
            </section>
        </>
    );
}
