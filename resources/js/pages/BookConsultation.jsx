import { useState } from 'react';
import toast from 'react-hot-toast';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';

export default function BookConsultation() {
    const { data: services } = useApi(() => publicApi.getServices());
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        preferred_date: '',
        preferred_time: '',
        message: '',
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const result = await publicApi.submitConsultation(form);
            toast.success(result.data?.message || 'Consultation booked! We will confirm shortly.');
            setForm({ name: '', email: '', phone: '', company: '', service: '', preferred_date: '', preferred_time: '', message: '' });
        } catch (err) {
            toast.error(err.message || 'Booking failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <SEO title="Book a Consultation" description="Schedule a free consultation with our expert team." />
            <PageHero
                title="Book a Consultation"
                subtitle="Free 30-minute strategy session with our experts"
                breadcrumbs={[
                    { to: '/', label: 'Home' },
                    { label: 'Book Consultation' },
                ]}
            />

            <section className="section-padding">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-lg-5">
                            <h3 className="mb-4">What to Expect</h3>
                            <div className="timeline-item">
                                <h6>Discovery Call</h6>
                                <p className="text-muted small mb-0">We learn about your business, challenges, and goals.</p>
                            </div>
                            <div className="timeline-item">
                                <h6>Expert Analysis</h6>
                                <p className="text-muted small mb-0">Our team evaluates your needs and identifies opportunities.</p>
                            </div>
                            <div className="timeline-item">
                                <h6>Tailored Recommendations</h6>
                                <p className="text-muted small mb-0">Receive actionable insights and a proposed roadmap.</p>
                            </div>
                            <div className="timeline-item border-0">
                                <h6>Next Steps</h6>
                                <p className="text-muted small mb-0">No obligation — decide if we&apos;re the right fit for your project.</p>
                            </div>
                        </div>

                        <div className="col-lg-7">
                            <form onSubmit={handleSubmit} className="glass-card-light p-4 p-lg-5">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">Full Name *</label>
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
                                        <label className="form-label">Company</label>
                                        <input type="text" className="form-control" name="company" value={form.company} onChange={handleChange} />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Service of Interest</label>
                                        <select className="form-select" name="service" value={form.service} onChange={handleChange}>
                                            <option value="">Select a service</option>
                                            {(services || []).map((s) => (
                                                <option key={s.slug} value={s.slug}>{s.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Preferred Date *</label>
                                        <input type="date" className="form-control" name="preferred_date" value={form.preferred_date} onChange={handleChange} required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Preferred Time *</label>
                                        <select className="form-select" name="preferred_time" value={form.preferred_time} onChange={handleChange} required>
                                            <option value="">Select time</option>
                                            <option value="09:00">9:00 AM</option>
                                            <option value="10:00">10:00 AM</option>
                                            <option value="11:00">11:00 AM</option>
                                            <option value="13:00">1:00 PM</option>
                                            <option value="14:00">2:00 PM</option>
                                            <option value="15:00">3:00 PM</option>
                                            <option value="16:00">4:00 PM</option>
                                        </select>
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Message</label>
                                        <textarea className="form-control" name="message" rows="4" value={form.message} onChange={handleChange} placeholder="Tell us briefly about what you'd like to discuss..." />
                                    </div>
                                    <div className="col-12">
                                        <button type="submit" className="btn btn-ibs-primary btn-lg w-100" disabled={loading}>
                                            {loading ? 'Booking...' : 'Book Consultation'}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
