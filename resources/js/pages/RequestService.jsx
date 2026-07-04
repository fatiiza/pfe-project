import { useState } from 'react';
import toast from 'react-hot-toast';
import SEO from '../components/layout/SEO';
import PageHero from '../components/layout/PageHero';
import useApi from '../hooks/useApi';
import { publicApi } from '../services/api';
import { budgetOptions } from '../data/staticContent';

export default function RequestService() {
    const { data: services } = useApi(() => publicApi.getServices());
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        company_name: '',
        company_size: '',
        industry: '',
        website: '',
        service: '',
        budget: '',
        deadline: '',
        description: '',
        additional_notes: '',
    });
    const [files, setFiles] = useState([]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setFiles(Array.from(e.target.files));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const formData = new FormData();
            Object.entries(form).forEach(([key, value]) => {
                if (value) formData.append(key, value);
            });
            files.forEach((file) => formData.append('files[]', file));

            const result = await publicApi.submitServiceRequest(formData);
            toast.success(result.data?.message || 'Your service request has been submitted!');
            setForm({
                first_name: '', last_name: '', email: '', phone: '',
                company_name: '', company_size: '', industry: '', website: '',
                service: '', budget: '', deadline: '', description: '', additional_notes: '',
            });
            setFiles([]);
        } catch (err) {
            toast.error(err.message || 'Submission failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <SEO title="Request a Service" description="Submit a service request and our team will get back to you within 48 hours." />
            <PageHero
                title="Request a Service"
                subtitle="Tell us about your project and we'll craft the perfect solution"
                breadcrumbs={[
                    { to: '/', label: 'Home' },
                    { label: 'Request Service' },
                ]}
            />

            <section className="section-padding">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-9">
                            <form onSubmit={handleSubmit} className="glass-card-light p-4 p-lg-5">
                                <h4 className="form-section-title">Personal Information</h4>
                                <div className="row g-3 mb-4">
                                    <div className="col-md-6">
                                        <label className="form-label">First Name *</label>
                                        <input type="text" className="form-control" name="first_name" value={form.first_name} onChange={handleChange} required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Last Name *</label>
                                        <input type="text" className="form-control" name="last_name" value={form.last_name} onChange={handleChange} required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Email *</label>
                                        <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Phone *</label>
                                        <input type="tel" className="form-control" name="phone" value={form.phone} onChange={handleChange} required />
                                    </div>
                                </div>

                                <h4 className="form-section-title">Company Information</h4>
                                <div className="row g-3 mb-4">
                                    <div className="col-md-6">
                                        <label className="form-label">Company Name</label>
                                        <input type="text" className="form-control" name="company_name" value={form.company_name} onChange={handleChange} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Company Size</label>
                                        <select className="form-select" name="company_size" value={form.company_size} onChange={handleChange}>
                                            <option value="">Select size</option>
                                            <option value="1-10">1–10 employees</option>
                                            <option value="11-50">11–50 employees</option>
                                            <option value="51-200">51–200 employees</option>
                                            <option value="201-500">201–500 employees</option>
                                            <option value="500+">500+ employees</option>
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Industry</label>
                                        <input type="text" className="form-control" name="industry" value={form.industry} onChange={handleChange} placeholder="e.g. Finance, Healthcare" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Website</label>
                                        <input type="url" className="form-control" name="website" value={form.website} onChange={handleChange} placeholder="https://" />
                                    </div>
                                </div>

                                <h4 className="form-section-title">Project Details</h4>
                                <div className="row g-3 mb-4">
                                    <div className="col-md-6">
                                        <label className="form-label">Service *</label>
                                        <select className="form-select" name="service" value={form.service} onChange={handleChange} required>
                                            <option value="">Select a service</option>
                                            {(services || []).map((s) => (
                                                <option key={s.slug} value={s.slug}>{s.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Budget Range</label>
                                        <select className="form-select" name="budget" value={form.budget} onChange={handleChange}>
                                            <option value="">Select budget</option>
                                            {budgetOptions.map((opt) => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label">Desired Deadline</label>
                                        <input type="date" className="form-control" name="deadline" value={form.deadline} onChange={handleChange} />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Project Description *</label>
                                        <textarea className="form-control" name="description" rows="5" value={form.description} onChange={handleChange} required placeholder="Describe your project requirements, goals, and expectations..." />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Additional Notes</label>
                                        <textarea className="form-control" name="additional_notes" rows="3" value={form.additional_notes} onChange={handleChange} placeholder="Any other information you'd like to share..." />
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label">Attach Files</label>
                                        <input type="file" className="form-control" multiple onChange={handleFileChange} accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.zip" />
                                        <small className="text-muted">PDF, DOC, images, or ZIP files (max 10MB each)</small>
                                        {files.length > 0 && (
                                            <div className="mt-2">
                                                {files.map((f) => (
                                                    <span key={f.name} className="badge bg-light text-dark me-2">{f.name}</span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-ibs-primary btn-lg w-100" disabled={loading}>
                                    {loading ? 'Submitting...' : 'Submit Request'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
