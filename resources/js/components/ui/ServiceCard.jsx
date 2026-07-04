import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function ServiceCard({ service, index = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div className="service-card">
                <div className="service-icon">
                    <i className={`bi ${service.icon}`} />
                </div>
                <h4 className="mb-2">{service.name}</h4>
                <p className="text-muted mb-3">{service.short_description}</p>
                <Link to={`/services/${service.slug}`} className="text-decoration-none fw-semibold" style={{ color: 'var(--ibs-primary)' }}>
                    Learn More <i className="bi bi-arrow-right ms-1" />
                </Link>
            </div>
        </motion.div>
    );
}
