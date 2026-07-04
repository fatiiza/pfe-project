import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function ResetPassword() {
    const { resetPassword } = useAuth();
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [loading, setLoading] = useState(false);

    const token = searchParams.get('token') || '';
    const email = searchParams.get('email') || '';

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== passwordConfirmation) {
            toast.error('Passwords do not match');
            return;
        }
        setLoading(true);
        try {
            await resetPassword({ token, email, password, password_confirmation: passwordConfirmation });
            toast.success('Password reset successfully');
            navigate('/admin/login');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Unable to reset password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <h5 className="mb-1">Reset password</h5>
            <p className="text-muted small mb-4">Enter your new password below.</p>
            <form onSubmit={handleSubmit} className="admin-form">
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                        type="email"
                        id="email"
                        className="form-control"
                        value={email}
                        onChange={() => {}}
                        readOnly
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">New password</label>
                    <input
                        type="password"
                        id="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={8}
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="password_confirmation" className="form-label">Confirm password</label>
                    <input
                        type="password"
                        id="password_confirmation"
                        className="form-control"
                        value={passwordConfirmation}
                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-admin-primary w-100 mb-3" disabled={loading}>
                    {loading ? 'Resetting...' : 'Reset password'}
                </button>
                <Link to="/admin/login" className="btn btn-admin-outline w-100 text-center text-decoration-none">
                    Back to login
                </Link>
            </form>
        </>
    );
}
