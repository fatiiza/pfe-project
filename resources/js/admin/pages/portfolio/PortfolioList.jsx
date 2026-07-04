import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';
import DataTable from '../../components/DataTable';
import ConfirmModal from '../../components/ConfirmModal';

export default function PortfolioList() {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [pagination, setPagination] = useState({});
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [deleteId, setDeleteId] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const fetchItems = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await adminApi.get('/portfolio', { params: { search, page } });
            setItems(data.data || data);
            setPagination(data.meta || data.pagination || {});
        } catch {
            setItems([]);
        } finally {
            setLoading(false);
        }
    }, [search, page]);

    useEffect(() => {
        const timer = setTimeout(fetchItems, 300);
        return () => clearTimeout(timer);
    }, [fetchItems]);

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await adminApi.delete(`/portfolio/${deleteId}`);
            toast.success('Item deleted');
            setDeleteId(null);
            fetchItems();
        } catch {
            toast.error('Delete failed');
        } finally {
            setDeleting(false);
        }
    };

    const columns = [
        { key: 'title', label: 'Title', render: (row) => (
            <Link to={`/admin/portfolio/${row.id}/edit`} className="text-decoration-none fw-medium">{row.title}</Link>
        )},
        { key: 'category', label: 'Category' },
        { key: 'status', label: 'Status', type: 'status' },
        { key: 'created_at', label: 'Created', render: (row) => new Date(row.created_at).toLocaleDateString() },
    ];

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Portfolio</h1>
                    <p className="breadcrumb-text mb-0">Manage portfolio projects and case studies</p>
                </div>
                <button type="button" className="btn btn-admin-primary" onClick={() => navigate('/admin/portfolio/new')}>
                    <i className="bi bi-plus-lg me-1" />Add Project
                </button>
            </div>

            <DataTable
                columns={columns}
                data={items}
                loading={loading}
                pagination={pagination}
                onPageChange={setPage}
                toolbar={
                    <input type="search" className="form-control form-control-sm" style={{ maxWidth: 280 }} placeholder="Search portfolio..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
                }
                    rowActions={(row) => (
                        <div className="btn-group btn-group-sm">
                            <button type="button" className="btn btn-admin-outline btn-sm" onClick={() => navigate(`/admin/portfolio/${row.id}/edit`)}><i className="bi bi-pencil" /></button>
                            <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => setDeleteId(row.id)}><i className="bi bi-trash" /></button>
                        </div>
                    )}
            />

            <ConfirmModal show={!!deleteId} title="Delete Project" message="Are you sure you want to delete this portfolio item?" confirmLabel="Delete" loading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
        </>
    );
}
