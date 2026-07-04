import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';
import StatusBadge from '../../components/StatusBadge';
import FileUpload from '../../components/FileUpload';

export default function ClientDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [client, setClient] = useState(null);
    const [history, setHistory] = useState([]);
    const [notes, setNotes] = useState([]);
    const [documents, setDocuments] = useState([]);
    const [activeTab, setActiveTab] = useState('profile');
    const [noteText, setNoteText] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        Promise.all([
            adminApi.get(`/clients/${id}`),
            adminApi.get(`/clients/${id}/history`).catch(() => ({ data: [] })),
            adminApi.get(`/clients/${id}/notes`).catch(() => ({ data: [] })),
            adminApi.get(`/clients/${id}/documents`).catch(() => ({ data: [] })),
        ]).then(([clientRes, historyRes, notesRes, docsRes]) => {
            setClient(clientRes.data.data || clientRes.data);
            setHistory(historyRes.data.data || historyRes.data || []);
            setNotes(notesRes.data.data || notesRes.data || []);
            setDocuments(docsRes.data.data || docsRes.data || []);
        }).catch(() => toast.error('Client not found'))
            .finally(() => setLoading(false));
    }, [id]);

    const addNote = async () => {
        if (!noteText.trim()) return;
        setSaving(true);
        try {
            const { data } = await adminApi.post(`/clients/${id}/notes`, { content: noteText });
            setNotes((prev) => [data.data || data, ...prev]);
            setNoteText('');
            toast.success('Note added');
        } catch {
            toast.error('Failed to add note');
        } finally {
            setSaving(false);
        }
    };

    const handleFileUpload = async (files) => {
        const formData = new FormData();
        files.forEach((f) => formData.append('files[]', f));
        try {
            const { data } = await adminApi.post(`/clients/${id}/documents`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setDocuments((prev) => [...(data.data || data), ...prev]);
            toast.success('Document uploaded');
        } catch {
            toast.error('Upload failed');
        }
    };

    if (loading) {
        return <div className="admin-spinner"><div className="spinner-border text-primary" /></div>;
    }

    if (!client) {
        return <div className="text-center py-5"><p>Client not found</p><Link to="/admin/clients">Back to clients</Link></div>;
    }

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>{client.name}</h1>
                    <p className="breadcrumb-text mb-0">
                        <Link to="/admin/clients" className="text-decoration-none">Clients</Link> / {client.name}
                    </p>
                </div>
                <div className="d-flex gap-2">
                    <button type="button" className="btn btn-admin-outline" onClick={() => navigate(`/admin/clients/${id}/edit`)}>
                        <i className="bi bi-pencil me-1" />Edit
                    </button>
                </div>
            </div>

            <ul className="nav detail-tabs mb-4">
                {['profile', 'history', 'notes', 'documents'].map((tab) => (
                    <li key={tab} className="nav-item">
                        <button type="button" className={`nav-link ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    </li>
                ))}
            </ul>

            {activeTab === 'profile' && (
                <div className="row g-3">
                    <div className="col-lg-8">
                        <div className="admin-card">
                            <div className="admin-card-header">Profile Information</div>
                            <div className="admin-card-body">
                                <div className="row g-3">
                                    <div className="col-md-6"><label className="text-muted small">Email</label><p className="mb-0">{client.email}</p></div>
                                    <div className="col-md-6"><label className="text-muted small">Phone</label><p className="mb-0">{client.phone || '—'}</p></div>
                                    <div className="col-md-6"><label className="text-muted small">Company</label><p className="mb-0">{client.company || '—'}</p></div>
                                    <div className="col-md-6"><label className="text-muted small">Status</label><p className="mb-0"><StatusBadge status={client.status} /></p></div>
                                    <div className="col-12"><label className="text-muted small">Address</label><p className="mb-0">{client.address || '—'}</p></div>
                                    <div className="col-12"><label className="text-muted small">Notes</label><p className="mb-0">{client.notes || '—'}</p></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="admin-card">
                            <div className="admin-card-header">Quick Stats</div>
                            <div className="admin-card-body">
                                <div className="d-flex justify-content-between mb-2"><span className="text-muted">Requests</span><strong>{client.requests_count ?? 0}</strong></div>
                                <div className="d-flex justify-content-between mb-2"><span className="text-muted">Payments</span><strong>{client.payments_count ?? 0}</strong></div>
                                <div className="d-flex justify-content-between"><span className="text-muted">Member since</span><strong>{new Date(client.created_at).toLocaleDateString()}</strong></div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'history' && (
                <div className="admin-card">
                    <div className="admin-card-body">
                        {history.length === 0 ? (
                            <p className="text-muted mb-0">No history recorded</p>
                        ) : (
                            <div className="timeline">
                                {history.map((item, i) => (
                                    <div key={item.id || i} className="timeline-item">
                                        <time>{new Date(item.created_at).toLocaleString()}</time>
                                        <p>{item.description || item.action}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {activeTab === 'notes' && (
                <div className="admin-card">
                    <div className="admin-card-body">
                        <div className="mb-4">
                            <textarea className="form-control mb-2" rows={3} placeholder="Add a note..." value={noteText} onChange={(e) => setNoteText(e.target.value)} />
                            <button type="button" className="btn btn-admin-primary btn-sm" onClick={addNote} disabled={saving}>Add Note</button>
                        </div>
                        {notes.length === 0 ? (
                            <p className="text-muted mb-0">No notes yet</p>
                        ) : (
                            notes.map((note) => (
                                <div key={note.id} className="border-bottom pb-3 mb-3">
                                    <p className="mb-1">{note.content}</p>
                                    <small className="text-muted">{new Date(note.created_at).toLocaleString()} · {note.author?.name || 'Admin'}</small>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}

            {activeTab === 'documents' && (
                <div className="admin-card">
                    <div className="admin-card-body">
                        <FileUpload onUpload={handleFileUpload} existingFiles={documents} multiple />
                    </div>
                </div>
            )}
        </>
    );
}
