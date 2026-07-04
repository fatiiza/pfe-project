const STATUS_MAP = {
    pending: 'pending',
    active: 'active',
    approved: 'approved',
    completed: 'completed',
    paid: 'paid',
    in_progress: 'in_progress',
    processing: 'processing',
    rejected: 'rejected',
    cancelled: 'cancelled',
    failed: 'failed',
    draft: 'draft',
    inactive: 'inactive',
    new: 'pending',
    open: 'in_progress',
    closed: 'completed',
};

export default function StatusBadge({ status, label }) {
    const normalized = (status || '').toLowerCase().replace(/\s+/g, '_');
    const variant = STATUS_MAP[normalized] || 'draft';
    const display = label || (status || 'unknown').replace(/_/g, ' ');

    return <span className={`status-badge ${variant}`}>{display}</span>;
}
