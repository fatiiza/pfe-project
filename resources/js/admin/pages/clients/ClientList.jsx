import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';
import DataTable from '../../components/DataTable';
import ConfirmModal from '../../components/ConfirmModal';

export default function ClientList() {
    const navigate = useNavigate();
    const [clients, setClients] = useState([]);
    const [pagination, setPagination] = useState({});
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [sortField, setSortField] = useState('created_at');
    const [sortDirection, setSortDirection] = useState('desc');
    const [page, setPage] = useState(1);
    const [deleteId, setDeleteId] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const fetchClients = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await adminApi.get('/clients', {
                params: { search, sort: sortField, direction: sortDirection, page },
            });
            setClients(data.data || data);
            setPagination(data.meta || data.pagination || {});
        } catch {
            setClients([]);
        } finally {
            setLoading(false);
        }
    }, [search, sortField, sortDirection, page]);

    useEffect(() => {
        const timer = setTimeout(fetchClients, 300);
        return () => clearTimeout(timer);
    }, [fetchClients]);

    const handleExport = async () => {
        try {
            const { data } = await adminApi.get('/clients/export', { responseType: 'blob', params: { search } });
            const url = window.URL.createObjectURL(new Blob([data]));
            const a = document.createElement('a');
            a.href = url;
            a.download = 'clients.csv';
            a.click();
            toast.success('Export downloaded');
        } catch {
            toast.error('Export failed');
        }
    };

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await adminApi.delete(`/clients/${deleteId}`);
            toast.success('Client deleted');
            setDeleteId(null);
            fetchClients();
        } catch {
            toast.error('Unable to delete client');
        } finally {
            setDeleting(false);
        }
    };

    const columns = [
        { key: 'name', label: 'Name', sortable: true, render: (row) => (
            <Link to={`/admin/clients/${row.id}`} className="text-decoration-none fw-medium">{row.name}</Link>
        )},
        { key: 'email', label: 'Email', sortable: true },
        { key: 'phone', label: 'Phone' },
        { key: 'company', label: 'Company', sortable: true },
        { key: 'status', label: 'Status', type: 'status', sortable: true },
        { key: 'created_at', label: 'Joined', sortable: true, render: (row) => new Date(row.created_at).toLocaleDateString() },
    ];

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Clients</h1>
                    <p className="breadcrumb-text mb-0">Manage your client database</p>
                </div>
                <button type="button" className="btn btn-admin-primary" onClick={() => navigate('/admin/clients/new')}>
                    <i className="bi bi-plus-lg me-1" />Add Client
                </button>
            </div>

            <DataTable
                columns={columns}
                data={clients}
                loading={loading}
                pagination={pagination}
                onPageChange={setPage}
                onSort={(field, dir) => { setSortField(field); setSortDirection(dir); }}
                sortField={sortField}
                sortDirection={sortDirection}
                toolbar={
                    <>
                        <input
                            type="search"
                            className="form-control form-control-sm"
                            style={{ maxWidth: 280 }}
                            placeholder="Search clients..."
                            value={search}
                            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                        />
                        <button type="button" className="btn btn-admin-outline btn-sm" onClick={handleExport}>
                            <i className="bi bi-download me-1" />Export
                        </button>
                    </>
                }
                rowActions={(row) => (
                    <div className="btn-group btn-group-sm">
                        <button type="button" className="btn btn-admin-outline btn-sm" onClick={() => navigate(`/admin/clients/${row.id}/edit`)}>
                            <i className="bi bi-pencil" />
                        </button>
                        <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => setDeleteId(row.id)}>
                            <i className="bi bi-trash" />
                        </button>
                    </div>
                )}
            />

            <ConfirmModal
                show={!!deleteId}
                title="Delete Client"
                message="Are you sure you want to delete this client? This action cannot be undone."
                confirmLabel="Delete"
                loading={deleting}
                onConfirm={handleDelete}
                onCancel={() => setDeleteId(null)}
            />
        </>
    );
}
