import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import adminApi from '../../services/adminApi';
import { useAuth } from '../../context/AuthContext';

export default function SettingsPage() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('general');
    const [settings, setSettings] = useState({});
    const [profile, setProfile] = useState({ name: '', email: '', current_password: '', password: '', password_confirmation: '' });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        Promise.all([
            adminApi.get('/settings').catch(() => ({ data: {} })),
        ]).then(([settingsRes]) => {
            setSettings(settingsRes.data.data || settingsRes.data || {});
            setProfile((prev) => ({
                ...prev,
                name: user?.name || '',
                email: user?.email || '',
            }));
        }).finally(() => setLoading(false));
    }, [user]);

    const handleSettingsChange = (e) => {
        setSettings((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleProfileChange = (e) => {
        setProfile((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const saveSettings = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await adminApi.put('/settings', settings);
            toast.success('Settings saved');
        } catch {
            toast.error('Failed to save settings');
        } finally {
            setSaving(false);
        }
    };

    const saveProfile = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await adminApi.put('/profile', profile);
            toast.success('Profile updated');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Profile update failed');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="admin-spinner"><div className="spinner-border text-primary" /></div>;

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Settings</h1>
                    <p className="breadcrumb-text mb-0">Manage application and account settings</p>
                </div>
            </div>

            <ul className="nav detail-tabs mb-4">
                {['general', 'notifications', 'profile'].map((tab) => (
                    <li key={tab} className="nav-item">
                        <button type="button" className={`nav-link ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                    </li>
                ))}
            </ul>

            {activeTab === 'general' && (
                <div className="admin-card">
                    <div className="admin-card-body">
                        <form onSubmit={saveSettings} className="admin-form">
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">Company Name</label>
                                    <input type="text" name="company_name" className="form-control" value={settings.company_name || 'Infinity Business Solutions'} onChange={handleSettingsChange} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Support Email</label>
                                    <input type="email" name="support_email" className="form-control" value={settings.support_email || ''} onChange={handleSettingsChange} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Phone</label>
                                    <input type="tel" name="phone" className="form-control" value={settings.phone || ''} onChange={handleSettingsChange} />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Timezone</label>
                                    <select name="timezone" className="form-select" value={settings.timezone || 'UTC'} onChange={handleSettingsChange}>
                                        <option value="UTC">UTC</option>
                                        <option value="America/New_York">Eastern Time</option>
                                        <option value="America/Chicago">Central Time</option>
                                        <option value="America/Los_Angeles">Pacific Time</option>
                                    </select>
                                </div>
                                <div className="col-12">
                                    <label className="form-label">Address</label>
                                    <textarea name="address" className="form-control" rows={2} value={settings.address || ''} onChange={handleSettingsChange} />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-admin-primary mt-4" disabled={saving}>{saving ? 'Saving...' : 'Save Settings'}</button>
                        </form>
                    </div>
                </div>
            )}

            {activeTab === 'notifications' && (
                <div className="admin-card">
                    <div className="admin-card-body">
                        <form onSubmit={saveSettings} className="admin-form">
                            {[
                                { key: 'notify_new_request', label: 'New request submissions' },
                                { key: 'notify_new_contact', label: 'New contact form messages' },
                                { key: 'notify_payment', label: 'Payment received' },
                                { key: 'notify_meeting', label: 'Meeting reminders' },
                            ].map(({ key, label }) => (
                                <div key={key} className="form-check form-switch mb-3">
                                    <input className="form-check-input" type="checkbox" id={key} name={key} checked={!!settings[key]} onChange={(e) => setSettings((prev) => ({ ...prev, [key]: e.target.checked }))} />
                                    <label className="form-check-label" htmlFor={key}>{label}</label>
                                </div>
                            ))}
                            <button type="submit" className="btn btn-admin-primary" disabled={saving}>{saving ? 'Saving...' : 'Save Preferences'}</button>
                        </form>
                    </div>
                </div>
            )}

            {activeTab === 'profile' && (
                <div className="admin-card">
                    <div className="admin-card-body">
                        <form onSubmit={saveProfile} className="admin-form">
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <label className="form-label">Name</label>
                                    <input type="text" name="name" className="form-control" value={profile.name} onChange={handleProfileChange} required />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Email</label>
                                    <input type="email" name="email" className="form-control" value={profile.email} onChange={handleProfileChange} required />
                                </div>
                                <div className="col-12"><hr /><h6 className="mb-3">Change Password</h6></div>
                                <div className="col-md-4">
                                    <label className="form-label">Current Password</label>
                                    <input type="password" name="current_password" className="form-control" value={profile.current_password} onChange={handleProfileChange} />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">New Password</label>
                                    <input type="password" name="password" className="form-control" value={profile.password} onChange={handleProfileChange} />
                                </div>
                                <div className="col-md-4">
                                    <label className="form-label">Confirm Password</label>
                                    <input type="password" name="password_confirmation" className="form-control" value={profile.password_confirmation} onChange={handleProfileChange} />
                                </div>
                            </div>
                            <button type="submit" className="btn btn-admin-primary mt-4" disabled={saving}>{saving ? 'Saving...' : 'Update Profile'}</button>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
