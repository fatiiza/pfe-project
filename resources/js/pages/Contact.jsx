import { useState } from 'react';
import toast from 'react-hot-toast';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import { companyInfo } from '../data/staticContent';
import { publicApi } from '../services/api';

export default function Contact() {
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const result = await publicApi.submitContact(form);
            toast.success(result.data?.message || 'Message sent! We will respond within 24 hours.');
            setForm({ name: '', email: '', phone: '', subject: '', message: '' });
        } catch (err) {
            toast.error(err.message || 'Failed to send message. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <SEO title="Contact Us" description="Get in touch with Infinity Business Solutions. We're here to help." />
            <PageHero
                title="Contact Us"
                subtitle="We'd love to hear from you"
                breadcrumbs={[{ to: '/', label: 'Home' }, { label: 'Contact' }]}
            />

            <section className="section-padding">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-5">
                            <h3 className="mb-4">Get In Touch</h3>
                            <p className="text-muted mb-4">
                                Have a question or ready to start your next project? Reach out and our team will respond within 24 hours.
                            </p>

                            <div className="d-flex gap-3 mb-4">
                                <div className="service-icon flex-shrink-0" style={{ width: 48, height: 48, fontSize: '1.2rem' }}>
                                    <i className="bi bi-envelope" />
                                </div>
                                <div>
                                    <h6 className="mb-1">Email</h6>
                                    <a href={`mailto:${companyInfo.email}`} style={{ color: 'var(--ibs-primary)' }}>{companyInfo.email}</a>
                                </div>
                            </div>

                            <div className="d-flex gap-3 mb-4">
                                <div className="service-icon flex-shrink-0" style={{ width: 48, height: 48, fontSize: '1.2rem' }}>
                                    <i className="bi bi-telephone" />
                                </div>
                                <div>
                                    <h6 className="mb-1">Phone</h6>
                                    <a href={`tel:${companyInfo.phone}`} style={{ color: 'var(--ibs-primary)' }}>{companyInfo.phone}</a>
                                </div>
                            </div>

                            <div className="d-flex gap-3 mb-4">
                                <div className="service-icon flex-shrink-0" style={{ width: 48, height: 48, fontSize: '1.2rem' }}>
                                    <i className="bi bi-geo-alt" />
                                </div>
                                <div>
                                    <h6 className="mb-1">Address</h6>
                                    <p className="text-muted mb-0">{companyInfo.address}</p>
                                </div>
                            </div>

                            <div className="d-flex gap-3">
                                <div className="service-icon flex-shrink-0" style={{ width: 48, height: 48, fontSize: '1.2rem' }}>
                                    <i className="bi bi-clock" />
                                </div>
                                <div>
                                    <h6 className="mb-1">Business Hours</h6>
                                    <p className="text-muted mb-0">{companyInfo.hours}</p>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-7">
                            <form onSubmit={handleSubmit} className="glass-card-light p-4 p-lg-5 mb-4">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Name *</label>
                                        <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Email *</label>
                                        <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Phone</label>
                                        <input type="tel" className="form-control" name="phone" value={form.phone} onChange={handleChange} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Subject *</label>
                                        <input type="text" className="form-control" name="subject" value={form.subject} onChange={handleChange} required />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Message *</label>
                                        <textarea className="form-control" name="message" rows="5" value={form.message} onChange={handleChange} required />
                                    </div>
                                    <div className="col-12">
                                        <button type="submit" className="btn btn-ibs-primary btn-lg w-100" disabled={loading}>
                                            {loading ? 'Sending...' : 'Send Message'}
                                        </button>
                                    </div>
                                </div>
                            </form>

                            <div className="map-placeholder">
                                <iframe
                                    title="Office Location"
                                    src="https://maps.google.com/maps?q=New+York+NY&t=&z=13&ie=UTF8&iwloc=&output=embed"
                                    width="100%"
                                    height="350"
                                    style={{ border: 0, borderRadius: 'var(--ibs-radius)' }}
                                    allowFullScreen
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
