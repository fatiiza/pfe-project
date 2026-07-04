import { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';
import DataTable from '../../components/DataTable';

export default function NewsletterList() {
    const [subscribers, setSubscribers] = useState([]);
    const [pagination, setPagination] = useState({});
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);

    const fetchSubscribers = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await adminApi.get('/newsletter', { params: { search, page } });
            setSubscribers(data.data || data);
            setPagination(data.meta || data.pagination || {});
        } catch {
            setSubscribers([]);
        } finally {
            setLoading(false);
        }
    }, [search, page]);

    useEffect(() => {
        const timer = setTimeout(fetchSubscribers, 300);
        return () => clearTimeout(timer);
    }, [fetchSubscribers]);

    const handleExport = async () => {
        try {
            const { data } = await adminApi.get('/newsletter/export', { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([data]));
            const a = document.createElement('a');
            a.href = url;
            a.download = 'newsletter-subscribers.csv';
            a.click();
            toast.success('Export downloaded');
        } catch {
            toast.error('Export failed');
        }
    };

    const columns = [
        { key: 'email', label: 'Email', sortable: true },
        { key: 'name', label: 'Name' },
        { key: 'status', label: 'Status', type: 'status' },
        { key: 'subscribed_at', label: 'Subscribed', render: (row) => new Date(row.subscribed_at || row.created_at).toLocaleDateString() },
    ];

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Newsletter</h1>
                    <p className="breadcrumb-text mb-0">Manage newsletter subscribers</p>
                </div>
                <button type="button" className="btn btn-admin-outline" onClick={handleExport}>
                    <i className="bi bi-download me-1" />Export
                </button>
            </div>

            <DataTable
                columns={columns}
                data={subscribers}
                loading={loading}
                pagination={pagination}
                onPageChange={setPage}
                toolbar={
                    <input type="search" className="form-control form-control-sm" style={{ maxWidth: 280 }} placeholder="Search subscribers..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
                }
            />
        </>
    );
}
