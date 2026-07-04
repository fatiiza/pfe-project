import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import TopNav from '../components/TopNav';

export default function AdminLayout() {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="admin-layout">
            <div
                className={`sidebar-overlay ${mobileOpen ? 'show' : ''}`}
                onClick={() => setMobileOpen(false)}
                role="presentation"
            />
            <Sidebar
                collapsed={collapsed}
                mobileOpen={mobileOpen}
                onClose={() => setMobileOpen(false)}
            />
            <div className="admin-main">
                <TopNav
                    onToggleSidebar={() => setCollapsed(!collapsed)}
                    onToggleMobile={() => setMobileOpen(!mobileOpen)}
                />
                <main className="admin-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
