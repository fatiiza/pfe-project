import { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';
import DataTable from '../../components/DataTable';
import ConfirmModal from '../../components/ConfirmModal';

export default function BlogList() {
    const navigate = useNavigate();
    const [posts, setPosts] = useState([]);
    const [pagination, setPagination] = useState({});
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [deleteId, setDeleteId] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const fetchPosts = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await adminApi.get('/blog', { params: { search, page } });
            setPosts(data.data || data);
            setPagination(data.meta || data.pagination || {});
        } catch {
            setPosts([]);
        } finally {
            setLoading(false);
        }
    }, [search, page]);

    useEffect(() => {
        const timer = setTimeout(fetchPosts, 300);
        return () => clearTimeout(timer);
    }, [fetchPosts]);

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await adminApi.delete(`/blog/${deleteId}`);
            toast.success('Post deleted');
            setDeleteId(null);
            fetchPosts();
        } catch {
            toast.error('Delete failed');
        } finally {
            setDeleting(false);
        }
    };

    const columns = [
        { key: 'title', label: 'Title', render: (row) => (
            <Link to={`/admin/blog/${row.id}/edit`} className="text-decoration-none fw-medium">{row.title}</Link>
        )},
        { key: 'author', label: 'Author', render: (row) => row.author?.name || row.author_name || '—' },
        { key: 'status', label: 'Status', type: 'status' },
        { key: 'published_at', label: 'Published', render: (row) => row.published_at ? new Date(row.published_at).toLocaleDateString() : '—' },
    ];

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Blog</h1>
                    <p className="breadcrumb-text mb-0">Manage blog posts and articles</p>
                </div>
                <button type="button" className="btn btn-admin-primary" onClick={() => navigate('/admin/blog/new')}>
                    <i className="bi bi-plus-lg me-1" />New Post
                </button>
            </div>

            <DataTable
                columns={columns}
                data={posts}
                loading={loading}
                pagination={pagination}
                onPageChange={setPage}
                toolbar={
                    <input type="search" className="form-control form-control-sm" style={{ maxWidth: 280 }} placeholder="Search posts..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
                }
                    rowActions={(row) => (
                        <div className="btn-group btn-group-sm">
                            <button type="button" className="btn btn-admin-outline btn-sm" onClick={() => navigate(`/admin/blog/${row.id}/edit`)}><i className="bi bi-pencil" /></button>
                            <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => setDeleteId(row.id)}><i className="bi bi-trash" /></button>
                        </div>
                    )}
            />

            <ConfirmModal show={!!deleteId} title="Delete Post" message="Are you sure you want to delete this blog post?" confirmLabel="Delete" loading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
        </>
    );
}
