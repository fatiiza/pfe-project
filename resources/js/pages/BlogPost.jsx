import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

const articleContent = {
    'digital-transformation-2026': `
        The business landscape in 2026 is being reshaped by several transformative technologies. Artificial intelligence has moved from experimental to essential, with companies leveraging AI for everything from customer service to predictive analytics.

        Cloud-native architectures continue to dominate, enabling businesses to scale rapidly while maintaining cost efficiency. The rise of edge computing is bringing processing power closer to data sources, reducing latency and improving real-time decision making.

        Sustainability is no longer optional — organizations are integrating green technology practices into their digital transformation strategies, from energy-efficient data centers to carbon-aware computing.

        For businesses looking to stay competitive, the key is not adopting every new technology, but strategically selecting solutions that align with business objectives and deliver measurable ROI.
    `,
    'ai-business-automation': `
        Artificial intelligence is revolutionizing how businesses operate, automating tasks that once required significant human effort. From intelligent document processing to predictive maintenance, AI is creating new efficiencies across every industry.

        Machine learning models can now analyze vast datasets to identify patterns and opportunities that would be impossible for humans to detect manually. Natural language processing enables sophisticated chatbots and virtual assistants that handle customer inquiries with increasing sophistication.

        The key to successful AI implementation is starting with well-defined use cases, ensuring data quality, and maintaining human oversight for critical decisions. Companies that approach AI strategically are seeing productivity gains of 30-40% in automated processes.
    `,
    'cloud-migration-guide': `
        Migrating to the cloud is one of the most impactful decisions a business can make. This guide walks through the essential steps for a successful migration.

        Begin with a thorough assessment of your current infrastructure, applications, and dependencies. Categorize workloads into migrate, refactor, or retire. Choose the right cloud provider based on your specific needs — AWS, Azure, and Google Cloud each have distinct strengths.

        Plan your migration in phases, starting with non-critical workloads to build confidence and refine your process. Implement robust security measures from day one, including identity management, encryption, and network security.

        Post-migration, focus on optimization — right-sizing resources, implementing auto-scaling, and leveraging cloud-native services to maximize the value of your investment.
    `,
    'brand-identity-tips': `
        A strong brand identity is the foundation of business success. It communicates who you are, what you stand for, and why customers should choose you over competitors.

        Start with clarity — define your brand's mission, values, and unique positioning. Your visual identity should be consistent across all touchpoints, from your logo and color palette to typography and imagery style.

        Develop comprehensive brand guidelines that ensure consistency as your team grows. Your brand voice should be distinctive and authentic, resonating with your target audience across all communication channels.

        Remember that branding is an ongoing process, not a one-time project. Regularly evaluate how your brand is perceived and evolve thoughtfully to stay relevant in changing markets.
    `,
};

export default function BlogPost() {
    const { slug } = useParams();
    const { data: post, loading } = useApi(() => publicApi.getBlogPost(slug), [slug]);

    if (loading) return <LoadingSpinner minHeight="60vh" />;

    if (!post) {
        return (
            <div className="not-found-section">
                <div>
                    <h1>404</h1>
                    <h3 className="mb-4">Article Not Found</h3>
                    <Link to="/blog" className="btn btn-ibs-primary">Back to Blog</Link>
                </div>
            </div>
        );
    }

    const content = articleContent[slug] || post.content || post.excerpt;

    return (
        <>
            <SEO title={post.title} description={post.excerpt} />
            <PageHero
                title={post.title}
                subtitle={`By ${post.author} · ${new Date(post.published_at).toLocaleDateString()}`}
                breadcrumbs={[
                    { to: '/', label: 'Home' },
                    { to: '/blog', label: 'Blog' },
                    { label: post.title },
                ]}
            />

            <section className="section-padding">
                <div className="container">
                    <div className="row justify-content-center">
                        <motion.article
                            className="col-lg-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <span className="badge bg-primary mb-3">{post.category}</span>
                            {content.split('\n').filter(Boolean).map((paragraph, i) => (
                                <p key={i} className="text-muted fs-5 mb-4">{paragraph.trim()}</p>
                            ))}
                            <hr className="my-5" />
                            <Link to="/blog" className="btn btn-ibs-outline">
                                <i className="bi bi-arrow-left me-2" />Back to Blog
                            </Link>
                        </motion.article>
                    </div>
                </div>
            </section>
        </>
    );
}
