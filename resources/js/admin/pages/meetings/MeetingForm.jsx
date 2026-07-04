import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';

const emptyForm = {
    title: '', client_id: '', start_at: '', end_at: '', location: '', type: 'in_person', notes: '', status: 'scheduled',
};

export default function MeetingForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [form, setForm] = useState(emptyForm);
    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        adminApi.get('/clients', { params: { per_page: 100 } })
            .then(({ data }) => setClients(data.data || data))
            .catch(() => setClients([]));
    }, []);

    useEffect(() => {
        if (!isEdit) return;
        adminApi.get(`/meetings/${id}`)
            .then(({ data }) => {
                const m = data.data || data;
                setForm({
                    title: m.title || '',
                    client_id: m.client_id || '',
                    start_at: m.start_at ? m.start_at.slice(0, 16) : '',
                    end_at: m.end_at ? m.end_at.slice(0, 16) : '',
                    location: m.location || '',
                    type: m.type || 'in_person',
                    notes: m.notes || '',
                    status: m.status || 'scheduled',
                });
            })
            .finally(() => setLoading(false));
    }, [id, isEdit]);

    const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (isEdit) {
                await adminApi.put(`/meetings/${id}`, form);
                toast.success('Meeting updated');
            } else {
                await adminApi.post('/meetings', form);
                toast.success('Meeting scheduled');
            }
            navigate('/admin/meetings');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Save failed');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="admin-spinner"><div className="spinner-border text-primary" /></div>;

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>{isEdit ? 'Edit Meeting' : 'Schedule Meeting'}</h1>
                    <p className="breadcrumb-text mb-0">
                        <Link to="/admin/meetings" className="text-decoration-none">Meetings</Link> / {isEdit ? 'Edit' : 'New'}
                    </p>
                </div>
            </div>

            <div className="admin-card">
                <div className="admin-card-body">
                    <form onSubmit={handleSubmit} className="admin-form">
                        <div className="row g-3">
                            <div className="col-md-8">
                                <label className="form-label">Title *</label>
                                <input type="text" name="title" className="form-control" value={form.title} onChange={handleChange} required />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Client</label>
                                <select name="client_id" className="form-select" value={form.client_id} onChange={handleChange}>
                                    <option value="">Select client</option>
                                    {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Start *</label>
                                <input type="datetime-local" name="start_at" className="form-control" value={form.start_at} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">End</label>
                                <input type="datetime-local" name="end_at" className="form-control" value={form.end_at} onChange={handleChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Location</label>
                                <input type="text" name="location" className="form-control" value={form.location} onChange={handleChange} />
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">Type</label>
                                <select name="type" className="form-select" value={form.type} onChange={handleChange}>
                                    <option value="in_person">In Person</option>
                                    <option value="video">Video Call</option>
                                    <option value="phone">Phone</option>
                                </select>
                            </div>
                            <div className="col-md-3">
                                <label className="form-label">Status</label>
                                <select name="status" className="form-select" value={form.status} onChange={handleChange}>
                                    <option value="scheduled">Scheduled</option>
                                    <option value="completed">Completed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                            <div className="col-12">
                                <label className="form-label">Notes</label>
                                <textarea name="notes" className="form-control" rows={3} value={form.notes} onChange={handleChange} />
                            </div>
                        </div>
                        <div className="d-flex gap-2 mt-4">
                            <button type="submit" className="btn btn-admin-primary" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
                            <button type="button" className="btn btn-admin-outline" onClick={() => navigate('/admin/meetings')}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
