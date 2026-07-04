import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function Blog() {
    const { data: posts, loading } = useApi(() => publicApi.getBlogPosts());

    return (
        <>
            <SEO title="Blog" description="Latest insights on business transformation, technology, and innovation." />
            <PageHero
                title="Blog & Insights"
                subtitle="Expert perspectives on business and technology"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Blog' }]}
            />

            <section className="section-padding">
                <div className="container">
                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="row g-4">
                            {(posts || []).map((post, i) => (
                                <div key={post.id} className="col-md-6 col-lg-4">
                                    <motion.div
                                        className="blog-card"
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <div className="blog-image">
                                            <i className={`bi ${post.icon || 'bi-newspaper'}`} />
                                        </div>
                                        <div className="blog-body">
                                            <div className="blog-meta">
                                                {post.category} &bull; {new Date(post.published_at).toLocaleDateString()}
                                            </div>
                                            <h5>{post.title}</h5>
                                            <p className="text-muted">{post.excerpt}</p>
                                            <Link to={`/blog/${post.slug}`} className="fw-semibold" style={{ color: 'var(--ibs-primary)' }}>
                                                Read More <i className="bi bi-arrow-right" />
                                            </Link>
                                        </div>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
