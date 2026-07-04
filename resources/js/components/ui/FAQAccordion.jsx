import { motion } from 'framer-motion';

export default function FAQAccordion({ faqs }) {
    return (
        <div className="accordion faq-accordion" id="faqAccordion">
            {faqs.map((faq, index) => (
                <motion.div
                    key={faq.id || index}
                    className="accordion-item"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                >
                    <h2 className="accordion-header">
                        <button
                            className={`accordion-button ${index !== 0 ? 'collapsed' : ''}`}
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target={`#faq-${faq.id || index}`}
                            aria-expanded={index === 0}
                        >
                            {faq.question}
                        </button>
                    </h2>
                    <div
                        id={`faq-${faq.id || index}`}
                        className={`accordion-collapse collapse ${index === 0 ? 'show' : ''}`}
                        data-bs-parent="#faqAccordion"
                    >
                        <div className="accordion-body">{faq.answer}</div>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
