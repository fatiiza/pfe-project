import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import ProjectCard from '../components/ui/ProjectCard';
import LoadingSpinner from '../components/layout/LoadingSpinner';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function Portfolio() {
    const { data: projects, loading } = useApi(() => publicApi.getPortfolio());

    return (
        <>
            <SEO title="Portfolio" description="Explore our portfolio of successful projects across industries." />
            <PageHero
                title="Our Portfolio"
                subtitle="Showcasing excellence across industries and technologies"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Portfolio' }]}
            />

            <section className="section-padding">
                <div className="container">
                    {loading ? (
                        <LoadingSpinner />
                    ) : (
                        <div className="row g-4">
                            {(projects || []).map((project, i) => (
                                <div key={project.id} className="col-md-6 col-lg-4">
                                    <ProjectCard project={project} index={i} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
