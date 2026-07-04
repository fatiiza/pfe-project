import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import adminApi, { TOKEN_KEY } from '../services/adminApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem('admin_user');
        return stored ? JSON.parse(stored) : null;
    });
    const [loading, setLoading] = useState(true);

    const fetchUser = useCallback(async () => {
        const token = localStorage.getItem(TOKEN_KEY);
        if (!token) {
            setUser(null);
            setLoading(false);
            return;
        }
        try {
            const { data } = await adminApi.get('/auth/me');
            setUser(data.user || data);
            localStorage.setItem('admin_user', JSON.stringify(data.user || data));
        } catch {
            localStorage.removeItem(TOKEN_KEY);
            localStorage.removeItem('admin_user');
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUser();
    }, [fetchUser]);

    const login = async (email, password, remember = false) => {
        const { data } = await adminApi.post('/auth/login', { email, password, remember });
        const token = data.token || data.access_token;
        localStorage.setItem(TOKEN_KEY, token);
        const userData = data.user || data;
        localStorage.setItem('admin_user', JSON.stringify(userData));
        setUser(userData);
        return userData;
    };

    const logout = async () => {
        try {
            await adminApi.post('/auth/logout');
        } catch {
            // ignore logout errors
        }
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem('admin_user');
        setUser(null);
    };

    const forgotPassword = (email) => adminApi.post('/auth/forgot-password', { email });

    const resetPassword = (payload) => adminApi.post('/auth/reset-password', payload);

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, forgotPassword, resetPassword, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}

export default AuthContext;
