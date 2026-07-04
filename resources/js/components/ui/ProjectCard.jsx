import { motion } from 'framer-motion';

export default function ProjectCard({ project, index = 0 }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div className="project-card">
                <div className="project-image">
                    <i className={`bi ${project.icon || 'bi-folder'}`} />
                </div>
                <div className="project-body">
                    <span className="project-tag">{project.category}</span>
                                    <h5 className="mb-2">{project.title}</h5>
                    <p className="text-muted small mb-2">{project.client}</p>
                    <p className="text-muted mb-0 small">{project.description}</p>
                </div>
            </div>
        </motion.div>
    );
}
