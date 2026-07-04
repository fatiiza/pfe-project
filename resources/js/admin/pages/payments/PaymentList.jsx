import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import adminApi from '../../services/adminApi';
import DataTable from '../../components/DataTable';

export default function PaymentList() {
    const navigate = useNavigate();
    const [payments, setPayments] = useState([]);
    const [pagination, setPagination] = useState({});
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);

    const fetchPayments = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await adminApi.get('/payments', { params: { search, page } });
            setPayments(data.data || data);
            setPagination(data.meta || data.pagination || {});
        } catch {
            setPayments([]);
        } finally {
            setLoading(false);
        }
    }, [search, page]);

    useEffect(() => {
        const timer = setTimeout(fetchPayments, 300);
        return () => clearTimeout(timer);
    }, [fetchPayments]);

    const columns = [
        { key: 'reference', label: 'Reference', render: (row) => (
            <Link to={`/admin/payments/${row.id}`} className="text-decoration-none fw-medium">{row.reference || `#${row.id}`}</Link>
        )},
        { key: 'client', label: 'Client', render: (row) => row.client?.name || row.client_name || '—' },
        { key: 'amount', label: 'Amount', render: (row) => `$${Number(row.amount || 0).toLocaleString()}` },
        { key: 'method', label: 'Method' },
        { key: 'status', label: 'Status', type: 'status' },
        { key: 'created_at', label: 'Date', render: (row) => new Date(row.created_at).toLocaleDateString() },
    ];

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Payments</h1>
                    <p className="breadcrumb-text mb-0">Track and manage payments</p>
                </div>
                <button type="button" className="btn btn-admin-primary" onClick={() => navigate('/admin/payments/new')}>
                    <i className="bi bi-plus-lg me-1" />Record Payment
                </button>
            </div>

            <DataTable
                columns={columns}
                data={payments}
                loading={loading}
                pagination={pagination}
                onPageChange={setPage}
                toolbar={
                    <input
                        type="search"
                        className="form-control form-control-sm"
                        style={{ maxWidth: 280 }}
                        placeholder="Search payments..."
                        value={search}
                        onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                    />
                }
                    rowActions={(row) => (
                        <button type="button" className="btn btn-admin-outline btn-sm" onClick={() => navigate(`/admin/payments/${row.id}/edit`)}>
                            Edit
                        </button>
                    )}
            />
        </>
    );
}
