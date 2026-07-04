import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
    { section: 'Main' },
    { to: '/admin', icon: 'bi-speedometer2', label: 'Dashboard', end: true },
    { to: '/admin/search', icon: 'bi-search', label: 'Search' },
    { section: 'Management' },
    { to: '/admin/clients', icon: 'bi-people', label: 'Clients' },
    { to: '/admin/requests', icon: 'bi-inbox', label: 'Requests' },
    { to: '/admin/payments', icon: 'bi-credit-card', label: 'Payments' },
    { to: '/admin/meetings', icon: 'bi-calendar-event', label: 'Meetings' },
    { section: 'Content' },
    { to: '/admin/blog', icon: 'bi-journal-text', label: 'Blog' },
    { to: '/admin/portfolio', icon: 'bi-briefcase', label: 'Portfolio' },
    { to: '/admin/newsletter', icon: 'bi-envelope-paper', label: 'Newsletter' },
    { to: '/admin/contacts', icon: 'bi-chat-dots', label: 'Contacts' },
    { section: 'System' },
    { to: '/admin/settings', icon: 'bi-gear', label: 'Settings' },
];

export default function Sidebar({ collapsed, mobileOpen, onClose }) {
    return (
        <aside className={`admin-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
            <div className="sidebar-brand">
                <div className="sidebar-brand-icon">
                    <i className="bi bi-infinity" />
                </div>
                <span className="sidebar-brand-text">Infinity Admin</span>
            </div>
            <nav className="sidebar-nav">
                {NAV_ITEMS.map((item, i) =>
                    item.section ? (
                        <div key={i} className="nav-section-title">{item.section}</div>
                    ) : (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) => `sidebar-nav-link ${isActive ? 'active' : ''}`}
                            onClick={onClose}
                        >
                            <i className={`bi ${item.icon}`} />
                            <span className="nav-label">{item.label}</span>
                        </NavLink>
                    )
                )}
            </nav>
        </aside>
    );
}
