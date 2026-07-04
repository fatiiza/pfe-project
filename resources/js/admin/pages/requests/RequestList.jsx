import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import adminApi from '../../services/adminApi';
import DataTable from '../../components/DataTable';

const STATUS_OPTIONS = ['', 'pending', 'in_progress', 'approved', 'completed', 'rejected', 'cancelled'];

export default function RequestList() {
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);
    const [pagination, setPagination] = useState({});
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [page, setPage] = useState(1);

    const fetchRequests = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await adminApi.get('/requests', { params: { search, status, page } });
            setRequests(data.data || data);
            setPagination(data.meta || data.pagination || {});
        } catch {
            setRequests([]);
        } finally {
            setLoading(false);
        }
    }, [search, status, page]);

    useEffect(() => {
        const timer = setTimeout(fetchRequests, 300);
        return () => clearTimeout(timer);
    }, [fetchRequests]);

    const columns = [
        { key: 'reference', label: 'Reference', render: (row) => (
            <Link to={`/admin/requests/${row.id}`} className="text-decoration-none fw-medium">
                {row.reference || row.title || `#${row.id}`}
            </Link>
        )},
        { key: 'client', label: 'Client', render: (row) => row.client?.name || row.client_name || '—' },
        { key: 'type', label: 'Type' },
        { key: 'status', label: 'Status', type: 'status' },
        { key: 'created_at', label: 'Submitted', render: (row) => new Date(row.created_at).toLocaleDateString() },
    ];

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Requests</h1>
                    <p className="breadcrumb-text mb-0">Manage service requests and applications</p>
                </div>
            </div>

            <DataTable
                columns={columns}
                data={requests}
                loading={loading}
                pagination={pagination}
                onPageChange={setPage}
                toolbar={
                    <div className="d-flex gap-2 flex-wrap">
                        <input
                            type="search"
                            className="form-control form-control-sm"
                            style={{ maxWidth: 240 }}
                            placeholder="Search requests..."
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                        />
                        <select
                            className="form-select form-select-sm"
                            style={{ maxWidth: 160 }}
                            value={status}
                            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
                        >
                            {STATUS_OPTIONS.map((s) => (
                                <option key={s} value={s}>{s ? s.replace(/_/g, ' ') : 'All statuses'}</option>
                            ))}
                        </select>
                    </div>
                }
                    rowActions={(row) => (
                        <button type="button" className="btn btn-admin-outline btn-sm" onClick={() => navigate(`/admin/requests/${row.id}`)}>
                            View
                        </button>
                    )}
            />
        </>
    );
}
