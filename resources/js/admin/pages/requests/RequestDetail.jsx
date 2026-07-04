import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';
import StatusBadge from '../../components/StatusBadge';
import FileUpload from '../../components/FileUpload';
import ConfirmModal from '../../components/ConfirmModal';

export default function RequestDetail() {
    const { id } = useParams();
    const [request, setRequest] = useState(null);
    const [timeline, setTimeline] = useState([]);
    const [notes, setNotes] = useState([]);
    const [files, setFiles] = useState([]);
    const [staff, setStaff] = useState([]);
    const [noteText, setNoteText] = useState('');
    const [assignTo, setAssignTo] = useState('');
    const [loading, setLoading] = useState(true);
    const [actionModal, setActionModal] = useState(null);
    const [processing, setProcessing] = useState(false);

    const fetchData = () => {
        Promise.all([
            adminApi.get(`/requests/${id}`),
            adminApi.get(`/requests/${id}/timeline`).catch(() => ({ data: [] })),
            adminApi.get(`/requests/${id}/notes`).catch(() => ({ data: [] })),
            adminApi.get(`/requests/${id}/files`).catch(() => ({ data: [] })),
            adminApi.get('/staff').catch(() => ({ data: [] })),
        ]).then(([reqRes, timelineRes, notesRes, filesRes, staffRes]) => {
            const req = reqRes.data.data || reqRes.data;
            setRequest(req);
            setTimeline(timelineRes.data.data || timelineRes.data || []);
            setNotes(notesRes.data.data || notesRes.data || []);
            setFiles(filesRes.data.data || filesRes.data || []);
            setStaff(staffRes.data.data || staffRes.data || []);
            setAssignTo(req.assigned_to || '');
        }).catch(() => toast.error('Request not found'))
            .finally(() => setLoading(false));
    };

    useEffect(() => { fetchData(); }, [id]);

    const updateStatus = async (status) => {
        setProcessing(true);
        try {
            await adminApi.patch(`/requests/${id}/status`, { status });
            toast.success(`Request ${status}`);
            setActionModal(null);
            fetchData();
        } catch {
            toast.error('Status update failed');
        } finally {
            setProcessing(false);
        }
    };

    const handleAssign = async () => {
        try {
            await adminApi.patch(`/requests/${id}/assign`, { assigned_to: assignTo });
            toast.success('Request assigned');
            fetchData();
        } catch {
            toast.error('Assignment failed');
        }
    };

    const addNote = async () => {
        if (!noteText.trim()) return;
        try {
            const { data } = await adminApi.post(`/requests/${id}/notes`, { content: noteText });
            setNotes((prev) => [data.data || data, ...prev]);
            setNoteText('');
            toast.success('Note added');
        } catch {
            toast.error('Failed to add note');
        }
    };

    const handleFileUpload = async (uploaded) => {
        const formData = new FormData();
        uploaded.forEach((f) => formData.append('files[]', f));
        try {
            const { data } = await adminApi.post(`/requests/${id}/files`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            setFiles((prev) => [...(data.data || data), ...prev]);
            toast.success('File uploaded');
        } catch {
            toast.error('Upload failed');
        }
    };

    if (loading) return <div className="admin-spinner"><div className="spinner-border text-primary" /></div>;
    if (!request) return <div className="text-center py-5"><Link to="/admin/requests">Back to requests</Link></div>;

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>{request.reference || request.title || `Request #${id}`}</h1>
                    <p className="breadcrumb-text mb-0">
                        <Link to="/admin/requests" className="text-decoration-none">Requests</Link> / Detail
                    </p>
                </div>
                <div className="d-flex gap-2 flex-wrap">
                    <StatusBadge status={request.status} />
                    <button type="button" className="btn btn-success btn-sm" onClick={() => setActionModal('approved')}>Approve</button>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => setActionModal('rejected')}>Reject</button>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => setActionModal('completed')}>Complete</button>
                </div>
            </div>

            <div className="row g-3">
                <div className="col-lg-8">
                    <div className="admin-card mb-3">
                        <div className="admin-card-header">Request Details</div>
                        <div className="admin-card-body">
                            <div className="row g-3">
                                <div className="col-md-6"><span className="text-muted small">Client</span><p>{request.client?.name || request.client_name}</p></div>
                                <div className="col-md-6"><span className="text-muted small">Type</span><p>{request.type || '—'}</p></div>
                                <div className="col-12"><span className="text-muted small">Description</span><p>{request.description || '—'}</p></div>
                            </div>
                        </div>
                    </div>

                    <div className="admin-card mb-3">
                        <div className="admin-card-header">Timeline</div>
                        <div className="admin-card-body">
                            {timeline.length === 0 ? (
                                <p className="text-muted mb-0">No timeline events</p>
                            ) : (
                                <div className="timeline">
                                    {timeline.map((item, i) => (
                                        <div key={item.id || i} className="timeline-item">
                                            <time>{new Date(item.created_at).toLocaleString()}</time>
                                            <p><StatusBadge status={item.status} /> {item.note || item.description}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="admin-card mb-3">
                        <div className="admin-card-header">Notes</div>
                        <div className="admin-card-body">
                            <textarea className="form-control mb-2" rows={2} placeholder="Add note..." value={noteText} onChange={(e) => setNoteText(e.target.value)} />
                            <button type="button" className="btn btn-admin-primary btn-sm mb-3" onClick={addNote}>Add Note</button>
                            {notes.map((note) => (
                                <div key={note.id} className="border-bottom pb-2 mb-2">
                                    <p className="mb-0 small">{note.content}</p>
                                    <small className="text-muted">{new Date(note.created_at).toLocaleString()}</small>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="admin-card">
                        <div className="admin-card-header">Files</div>
                        <div className="admin-card-body">
                            <FileUpload onUpload={handleFileUpload} existingFiles={files} multiple />
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="admin-card">
                        <div className="admin-card-header">Assign To</div>
                        <div className="admin-card-body">
                            <select className="form-select mb-2" value={assignTo} onChange={(e) => setAssignTo(e.target.value)}>
                                <option value="">Unassigned</option>
                                {staff.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                            <button type="button" className="btn btn-admin-primary btn-sm w-100" onClick={handleAssign}>Assign</button>
                        </div>
                    </div>
                </div>
            </div>

            <ConfirmModal
                show={!!actionModal}
                title={`${actionModal?.charAt(0).toUpperCase()}${actionModal?.slice(1)} Request`}
                message={`Are you sure you want to mark this request as ${actionModal}?`}
                confirmLabel="Confirm"
                variant={actionModal === 'rejected' ? 'danger' : 'primary'}
                loading={processing}
                onConfirm={() => updateStatus(actionModal)}
                onCancel={() => setActionModal(null)}
            />
        </>
    );
}
