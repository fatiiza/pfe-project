import { Outlet, Link } from 'react-router-dom';

export default function AuthLayout() {
    return (
        <div className="auth-layout">
            <div className="auth-card">
                <div className="auth-brand">
                    <div className="brand-icon">
                        <i className="bi bi-infinity" />
                    </div>
                    <h1>Infinity Business Solutions</h1>
                    <p className="text-muted small mb-0">Admin Portal</p>
                </div>
                <Outlet />
                <div className="text-center mt-4">
                    <Link to="/" className="small text-muted text-decoration-none">
                        <i className="bi bi-arrow-left me-1" />Back to website
                    </Link>
                </div>
            </div>
        </div>
    );
}
