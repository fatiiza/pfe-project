import { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';
import DataTable from '../../components/DataTable';
import ConfirmModal from '../../components/ConfirmModal';

export default function ContactList() {
    const [contacts, setContacts] = useState([]);
    const [pagination, setPagination] = useState({});
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [deleteId, setDeleteId] = useState(null);
    const [deleting, setDeleting] = useState(false);

    const fetchContacts = useCallback(async () => {
        setLoading(true);
        try {
            const { data } = await adminApi.get('/contacts', { params: { search, page } });
            setContacts(data.data || data);
            setPagination(data.meta || data.pagination || {});
        } catch {
            setContacts([]);
        } finally {
            setLoading(false);
        }
    }, [search, page]);

    useEffect(() => {
        const timer = setTimeout(fetchContacts, 300);
        return () => clearTimeout(timer);
    }, [fetchContacts]);

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await adminApi.delete(`/contacts/${deleteId}`);
            toast.success('Contact deleted');
            setDeleteId(null);
            fetchContacts();
        } catch {
            toast.error('Delete failed');
        } finally {
            setDeleting(false);
        }
    };

    const markRead = async (id) => {
        try {
            await adminApi.patch(`/contacts/${id}/read`);
            fetchContacts();
            toast.success('Marked as read');
        } catch {
            toast.error('Update failed');
        }
    };

    const columns = [
        { key: 'name', label: 'Name', render: (row) => <span className={!row.read_at ? 'fw-bold' : ''}>{row.name}</span> },
        { key: 'email', label: 'Email' },
        { key: 'subject', label: 'Subject' },
        { key: 'created_at', label: 'Received', render: (row) => new Date(row.created_at).toLocaleString() },
    ];

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Contacts</h1>
                    <p className="breadcrumb-text mb-0">Contact form submissions and inquiries</p>
                </div>
            </div>

            <DataTable
                columns={columns}
                data={contacts}
                loading={loading}
                pagination={pagination}
                onPageChange={setPage}
                toolbar={
                    <input type="search" className="form-control form-control-sm" style={{ maxWidth: 280 }} placeholder="Search contacts..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
                }
                rowActions={(row) => (
                    <div className="btn-group btn-group-sm">
                        {!row.read_at && (
                            <button type="button" className="btn btn-admin-outline btn-sm" onClick={() => markRead(row.id)}>Mark read</button>
                        )}
                        <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => setDeleteId(row.id)}><i className="bi bi-trash" /></button>
                    </div>
                )}
            />

            <ConfirmModal show={!!deleteId} title="Delete Contact" message="Are you sure you want to delete this contact submission?" confirmLabel="Delete" loading={deleting} onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
        </>
    );
}
