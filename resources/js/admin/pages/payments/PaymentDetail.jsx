import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import adminApi from '../../services/adminApi';
import StatusBadge from '../../components/StatusBadge';

export default function PaymentDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [payment, setPayment] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        adminApi.get(`/payments/${id}`)
            .then(({ data }) => setPayment(data.data || data))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="admin-spinner"><div className="spinner-border text-primary" /></div>;
    if (!payment) return <div className="text-center py-5"><Link to="/admin/payments">Back to payments</Link></div>;

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Payment {payment.reference || `#${id}`}</h1>
                    <p className="breadcrumb-text mb-0">
                        <Link to="/admin/payments" className="text-decoration-none">Payments</Link> / Detail
                    </p>
                </div>
                <button type="button" className="btn btn-admin-outline" onClick={() => navigate(`/admin/payments/${id}/edit`)}>
                    Edit
                </button>
            </div>

            <div className="admin-card">
                <div className="admin-card-body">
                    <div className="row g-3">
                        <div className="col-md-6"><span className="text-muted small">Client</span><p>{payment.client?.name || payment.client_name}</p></div>
                        <div className="col-md-6"><span className="text-muted small">Amount</span><p className="fs-4 fw-bold">${Number(payment.amount || 0).toLocaleString()}</p></div>
                        <div className="col-md-6"><span className="text-muted small">Method</span><p>{payment.method || '—'}</p></div>
                        <div className="col-md-6"><span className="text-muted small">Status</span><p><StatusBadge status={payment.status} /></p></div>
                        <div className="col-md-6"><span className="text-muted small">Date</span><p>{new Date(payment.created_at).toLocaleString()}</p></div>
                        <div className="col-12"><span className="text-muted small">Notes</span><p>{payment.notes || '—'}</p></div>
                    </div>
                </div>
            </div>
        </>
    );
}
