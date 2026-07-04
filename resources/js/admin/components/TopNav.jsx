import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DarkModeToggle from './DarkModeToggle';
import NotificationDropdown from './NotificationDropdown';

export default function TopNav({ onToggleSidebar, onToggleMobile }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/admin/search?q=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const handleLogout = async () => {
        await logout();
        navigate('/admin/login');
    };

    const initials = user?.name
        ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
        : 'AD';

    return (
        <header className="admin-topnav">
            <button type="button" className="topnav-btn d-lg-none" onClick={onToggleMobile} aria-label="Open menu">
                <i className="bi bi-list" />
            </button>
            <button type="button" className="topnav-btn d-none d-lg-flex" onClick={onToggleSidebar} aria-label="Toggle sidebar">
                <i className="bi bi-layout-sidebar" />
            </button>

            <form className="topnav-search" onSubmit={handleSearch}>
                <i className="bi bi-search" />
                <input
                    type="search"
                    placeholder="Search clients, requests, payments..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </form>

            <div className="topnav-actions">
                <DarkModeToggle />
                <NotificationDropdown />

                <div className="dropdown">
                    <button
                        type="button"
                        className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-2"
                        data-bs-toggle="dropdown"
                    >
                        <div className="profile-avatar">{initials}</div>
                        <span className="d-none d-md-inline small fw-medium" style={{ color: 'var(--admin-text)' }}>
                            {user?.name || 'Admin'}
                        </span>
                        <i className="bi bi-chevron-down small text-muted" />
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end profile-dropdown shadow-lg border-0 mt-2">
                        <li><span className="dropdown-item-text small text-muted">{user?.email}</span></li>
                        <li><hr className="dropdown-divider" /></li>
                        <li>
                            <button type="button" className="dropdown-item" onClick={() => navigate('/admin/settings')}>
                                <i className="bi bi-gear me-2" />Settings
                            </button>
                        </li>
                        <li>
                            <button type="button" className="dropdown-item text-danger" onClick={handleLogout}>
                                <i className="bi bi-box-arrow-right me-2" />Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </header>
    );
}
