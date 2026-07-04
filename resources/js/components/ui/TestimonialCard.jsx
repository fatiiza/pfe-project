import { motion } from 'framer-motion';

export default function TestimonialCard({ testimonial, index = 0 }) {
    const initials = testimonial.name
        .split(' ')
        .map((n) => n[0])
        .join('');

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div className="testimonial-card">
                <div className="quote-icon"><i className="bi bi-quote" /></div>
                <div className="stars mb-2">
                    {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                        <i key={i} className="bi bi-star-fill" />
                    ))}
                </div>
                <p className="mb-4">&ldquo;{testimonial.content}&rdquo;</p>
                <div className="d-flex align-items-center gap-3">
                    <div className="author-avatar">{initials}</div>
                    <div>
                        <h6 className="mb-0">{testimonial.name}</h6>
                        <small className="text-muted">{testimonial.role}, {testimonial.company}</small>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
