import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import { teamMembers, whyChooseUs } from '../data/staticContent';

export default function About() {
    return (
        <>
            <SEO title="About Us" description="Learn about Infinity Business Solutions — our mission, team, and commitment to excellence." />
            <PageHero
                title="About Us"
                subtitle="Driving innovation and excellence since 2014"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'About' }]}
            />

            <section className="section-padding">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-6">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <span className="section-label">Our Story</span>
                                <h2 className="section-title">Empowering Businesses to Reach Their Full Potential</h2>
                                <p className="text-muted">
                                    Founded in 2014, Infinity Business Solutions has grown from a small consulting firm
                                    into a full-service digital transformation partner trusted by companies worldwide.
                                </p>
                                <p className="text-muted">
                                    We combine strategic thinking with technical excellence to deliver solutions that
                                    don&apos;t just meet expectations — they exceed them. Our multidisciplinary team
                                    brings together consultants, developers, designers, and strategists united by a
                                    passion for innovation.
                                </p>
                                <Link to="/why-choose-us" className="btn btn-ibs-primary mt-3">
                                    Why Choose Us
                                </Link>
                            </motion.div>
                        </div>
                        <div className="col-lg-6">
                            <motion.div
                                className="glass-card-light p-4 p-lg-5"
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                            >
                                <div className="row g-4 text-center">
                                    <div className="col-6">
                                        <div className="stat-number fs-1 fw-bold text-gradient">500+</div>
                                        <p className="text-muted mb-0">Projects Completed</p>
                                    </div>
                                    <div className="col-6">
                                        <div className="stat-number fs-1 fw-bold text-gradient">150+</div>
                                        <p className="text-muted mb-0">Global Clients</p>
                                    </div>
                                    <div className="col-6">
                                        <div className="stat-number fs-1 fw-bold text-gradient">50+</div>
                                        <p className="text-muted mb-0">Team Members</p>
                                    </div>
                                    <div className="col-6">
                                        <div className="stat-number fs-1 fw-bold text-gradient">12+</div>
                                        <p className="text-muted mb-0">Years Experience</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-padding bg-light-section">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-label">Our Values</span>
                        <h2 className="section-title">What Drives Us</h2>
                    </div>
                    <div className="row g-4">
                        {whyChooseUs.slice(0, 4).map((item, i) => (
                            <div key={item.title} className="col-md-6 col-lg-3">
                                <motion.div
                                    className="service-card text-center h-100"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <div className="service-icon mx-auto">
                                        <i className={`bi ${item.icon}`} />
                                    </div>
                                    <h5>{item.title}</h5>
                                    <p className="text-muted small mb-0">{item.description}</p>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div className="text-center mb-5">
                        <span className="section-label">Leadership</span>
                        <h2 className="section-title">Meet Our Team</h2>
                    </div>
                    <div className="row g-4 justify-content-center">
                        {teamMembers.map((member, i) => (
                            <div key={member.name} className="col-6 col-md-4 col-lg-3">
                                <motion.div
                                    className="team-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <div className="team-avatar">{member.initials}</div>
                                    <h5 className="mb-1">{member.name}</h5>
                                    <p className="text-muted small mb-0">{member.role}</p>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
