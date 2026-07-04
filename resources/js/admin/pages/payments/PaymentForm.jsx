import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';

const emptyForm = {
    client_id: '', amount: '', method: 'bank_transfer', status: 'pending', reference: '', notes: '', paid_at: '',
};

export default function PaymentForm() {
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
        adminApi.get(`/payments/${id}`)
            .then(({ data }) => {
                const p = data.data || data;
                setForm({
                    client_id: p.client_id || '',
                    amount: p.amount || '',
                    method: p.method || 'bank_transfer',
                    status: p.status || 'pending',
                    reference: p.reference || '',
                    notes: p.notes || '',
                    paid_at: p.paid_at ? p.paid_at.slice(0, 10) : '',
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
                await adminApi.put(`/payments/${id}`, form);
                toast.success('Payment updated');
                navigate(`/admin/payments/${id}`);
            } else {
                const { data } = await adminApi.post('/payments', form);
                toast.success('Payment recorded');
                navigate(`/admin/payments/${data.data?.id || data.id}`);
            }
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
                    <h1>{isEdit ? 'Edit Payment' : 'Record Payment'}</h1>
                    <p className="breadcrumb-text mb-0">
                        <Link to="/admin/payments" className="text-decoration-none">Payments</Link> / {isEdit ? 'Edit' : 'New'}
                    </p>
                </div>
            </div>

            <div className="admin-card">
                <div className="admin-card-body">
                    <form onSubmit={handleSubmit} className="admin-form">
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label">Client *</label>
                                <select name="client_id" className="form-select" value={form.client_id} onChange={handleChange} required>
                                    <option value="">Select client</option>
                                    {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Amount *</label>
                                <input type="number" step="0.01" name="amount" className="form-control" value={form.amount} onChange={handleChange} required />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Method</label>
                                <select name="method" className="form-select" value={form.method} onChange={handleChange}>
                                    <option value="bank_transfer">Bank Transfer</option>
                                    <option value="credit_card">Credit Card</option>
                                    <option value="cash">Cash</option>
                                    <option value="check">Check</option>
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Status</label>
                                <select name="status" className="form-select" value={form.status} onChange={handleChange}>
                                    <option value="pending">Pending</option>
                                    <option value="paid">Paid</option>
                                    <option value="failed">Failed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Reference</label>
                                <input type="text" name="reference" className="form-control" value={form.reference} onChange={handleChange} />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Paid Date</label>
                                <input type="date" name="paid_at" className="form-control" value={form.paid_at} onChange={handleChange} />
                            </div>
                            <div className="col-12">
                                <label className="form-label">Notes</label>
                                <textarea name="notes" className="form-control" rows={3} value={form.notes} onChange={handleChange} />
                            </div>
                        </div>
                        <div className="d-flex gap-2 mt-4">
                            <button type="submit" className="btn btn-admin-primary" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
                            <button type="button" className="btn btn-admin-outline" onClick={() => navigate(-1)}>Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
