import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function ForgotPassword() {
    const { forgotPassword } = useAuth();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await forgotPassword(email);
            setSent(true);
            toast.success('Reset link sent to your email');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Unable to send reset link');
        } finally {
            setLoading(false);
        }
    };

    if (sent) {
        return (
            <div className="text-center">
                <i className="bi bi-envelope-check text-primary fs-1 mb-3 d-block" />
                <h5>Check your email</h5>
                <p className="text-muted small">We sent a password reset link to <strong>{email}</strong></p>
                <Link to="/admin/login" className="btn btn-admin-primary mt-3">Back to login</Link>
            </div>
        );
    }

    return (
        <>
            <h5 className="mb-1">Forgot password?</h5>
            <p className="text-muted small mb-4">Enter your email and we'll send you a reset link.</p>
            <form onSubmit={handleSubmit} className="admin-form">
                <div className="mb-4">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input
                        type="email"
                        id="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoFocus
                    />
                </div>
                <button type="submit" className="btn btn-admin-primary w-100 mb-3" disabled={loading}>
                    {loading ? 'Sending...' : 'Send reset link'}
                </button>
                <Link to="/admin/login" className="btn btn-admin-outline w-100 text-center text-decoration-none">
                    Back to login
                </Link>
            </form>
        </>
    );
}
