export default function StatCard({ icon, iconBg, label, value, change, changeType = 'positive' }) {
    return (
        <div className="stat-card">
            {icon && (
                <div className="stat-card-icon" style={{ background: iconBg || 'rgba(37, 99, 235, 0.1)', color: iconBg ? '#fff' : 'var(--admin-primary)' }}>
                    <i className={`bi ${icon}`} />
                </div>
            )}
            <div className="stat-card-value">{value ?? '—'}</div>
            <div className="stat-card-label">{label}</div>
            {change != null && (
                <div className={`stat-card-change ${changeType}`}>
                    <i className={`bi bi-arrow-${changeType === 'positive' ? 'up' : 'down'}-short me-1`} />
                    {change}
                </div>
            )}
        </div>
    );
}
