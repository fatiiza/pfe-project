import { useState, useEffect } from 'react';
import adminApi from '../services/adminApi';

export default function NotificationDropdown() {
    const [notifications, setNotifications] = useState([]);
    const [open, setOpen] = useState(false);
    const unreadCount = notifications.filter((n) => !n.read_at).length;

    useEffect(() => {
        adminApi.get('/notifications')
            .then(({ data }) => setNotifications(data.data || data || []))
            .catch(() => setNotifications([]));
    }, []);

    const markAsRead = async (id) => {
        try {
            await adminApi.post(`/notifications/${id}/read`);
            setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, read_at: new Date().toISOString() } : n))
            );
        } catch {
            // ignore
        }
    };

    return (
        <div className="dropdown">
            <button
                type="button"
                className="topnav-btn"
                data-bs-toggle="dropdown"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
            >
                <i className="bi bi-bell" />
                {unreadCount > 0 && <span className="badge-dot" />}
            </button>
            <div className="dropdown-menu dropdown-menu-end notification-dropdown shadow-lg border-0 mt-2">
                <div className="px-3 py-2 border-bottom d-flex justify-content-between align-items-center">
                    <strong className="small">Notifications</strong>
                    {unreadCount > 0 && <span className="badge bg-primary">{unreadCount} new</span>}
                </div>
                {notifications.length === 0 ? (
                    <div className="p-3 text-center text-muted small">No notifications</div>
                ) : (
                    notifications.slice(0, 8).map((n) => (
                        <div
                            key={n.id}
                            className={`notification-item ${!n.read_at ? 'unread' : ''}`}
                            onClick={() => markAsRead(n.id)}
                            role="button"
                        >
                            <p>{n.message || n.title}</p>
                            <time>{new Date(n.created_at).toLocaleString()}</time>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
