import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';

const emptyForm = {
    name: '', email: '', phone: '', company: '', address: '', status: 'active', notes: '',
};

export default function ClientForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [form, setForm] = useState(emptyForm);
    const [loading, setLoading] = useState(isEdit);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (!isEdit) return;
        adminApi.get(`/clients/${id}`)
            .then(({ data }) => {
                const client = data.data || data;
                setForm({
                    name: client.name || '',
                    email: client.email || '',
                    phone: client.phone || '',
                    company: client.company || '',
                    address: client.address || '',
                    status: client.status || 'active',
                    notes: client.notes || '',
                });
            })
            .catch(() => toast.error('Client not found'))
            .finally(() => setLoading(false));
    }, [id, isEdit]);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            if (isEdit) {
                await adminApi.put(`/clients/${id}`, form);
                toast.success('Client updated');
                navigate(`/admin/clients/${id}`);
            } else {
                const { data } = await adminApi.post('/clients', form);
                toast.success('Client created');
                navigate(`/admin/clients/${data.data?.id || data.id}`);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Save failed');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="admin-spinner"><div className="spinner-border text-primary" /></div>;
    }

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>{isEdit ? 'Edit Client' : 'New Client'}</h1>
                    <p className="breadcrumb-text mb-0">
                        <Link to="/admin/clients" className="text-decoration-none">Clients</Link> / {isEdit ? 'Edit' : 'New'}
                    </p>
                </div>
            </div>

            <div className="admin-card">
                <div className="admin-card-body">
                    <form onSubmit={handleSubmit} className="admin-form">
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label">Full Name *</label>
                                <input type="text" name="name" className="form-control" value={form.name} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Email *</label>
                                <input type="email" name="email" className="form-control" value={form.email} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Phone</label>
                                <input type="tel" name="phone" className="form-control" value={form.phone} onChange={handleChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Company</label>
                                <input type="text" name="company" className="form-control" value={form.company} onChange={handleChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Status</label>
                                <select name="status" className="form-select" value={form.status} onChange={handleChange}>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="pending">Pending</option>
                                </select>
                            </div>
                            <div className="col-12">
                                <label className="form-label">Address</label>
                                <input type="text" name="address" className="form-control" value={form.address} onChange={handleChange} />
                            </div>
                            <div className="col-12">
                                <label className="form-label">Notes</label>
                                <textarea name="notes" className="form-control" rows={4} value={form.notes} onChange={handleChange} />
                            </div>
                        </div>
                        <div className="d-flex gap-2 mt-4">
                            <button type="submit" className="btn btn-admin-primary" disabled={saving}>
                                {saving ? 'Saving...' : isEdit ? 'Update Client' : 'Create Client'}
                            </button>
                            <button type="button" className="btn btn-admin-outline" onClick={() => navigate(-1)}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
