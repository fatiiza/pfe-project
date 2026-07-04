import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import AdminLayout from './layouts/AdminLayout';
import AuthLayout from './layouts/AuthLayout';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Dashboard from './pages/Dashboard';
import SearchResults from './pages/SearchResults';
import ClientList from './pages/clients/ClientList';
import ClientDetail from './pages/clients/ClientDetail';
import ClientForm from './pages/clients/ClientForm';
import RequestList from './pages/requests/RequestList';
import RequestDetail from './pages/requests/RequestDetail';
import PaymentList from './pages/payments/PaymentList';
import PaymentDetail from './pages/payments/PaymentDetail';
import PaymentForm from './pages/payments/PaymentForm';
import MeetingCalendar from './pages/meetings/MeetingCalendar';
import MeetingForm from './pages/meetings/MeetingForm';
import BlogList from './pages/blog/BlogList';
import BlogForm from './pages/blog/BlogForm';
import PortfolioList from './pages/portfolio/PortfolioList';
import PortfolioForm from './pages/portfolio/PortfolioForm';
import NewsletterList from './pages/newsletter/NewsletterList';
import ContactList from './pages/contacts/ContactList';
import SettingsPage from './pages/settings/SettingsPage';

export default function AdminRoutes() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <Routes>
                    <Route element={<AuthLayout />}>
                        <Route path="login" element={<Login />} />
                        <Route path="forgot-password" element={<ForgotPassword />} />
                        <Route path="reset-password" element={<ResetPassword />} />
                    </Route>

                    <Route
                        element={
                            <ProtectedRoute>
                                <AdminLayout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<Dashboard />} />
                        <Route path="search" element={<SearchResults />} />
                        <Route path="clients" element={<ClientList />} />
                        <Route path="clients/new" element={<ClientForm />} />
                        <Route path="clients/:id" element={<ClientDetail />} />
                        <Route path="clients/:id/edit" element={<ClientForm />} />
                        <Route path="requests" element={<RequestList />} />
                        <Route path="requests/:id" element={<RequestDetail />} />
                        <Route path="payments" element={<PaymentList />} />
                        <Route path="payments/new" element={<PaymentForm />} />
                        <Route path="payments/:id" element={<PaymentDetail />} />
                        <Route path="payments/:id/edit" element={<PaymentForm />} />
                        <Route path="meetings" element={<MeetingCalendar />} />
                        <Route path="meetings/new" element={<MeetingForm />} />
                        <Route path="meetings/:id/edit" element={<MeetingForm />} />
                        <Route path="blog" element={<BlogList />} />
                        <Route path="blog/new" element={<BlogForm />} />
                        <Route path="blog/:id/edit" element={<BlogForm />} />
                        <Route path="portfolio" element={<PortfolioList />} />
                        <Route path="portfolio/new" element={<PortfolioForm />} />
                        <Route path="portfolio/:id/edit" element={<PortfolioForm />} />
                        <Route path="newsletter" element={<NewsletterList />} />
                        <Route path="contacts" element={<ContactList />} />
                        <Route path="settings" element={<SettingsPage />} />
                    </Route>

                    <Route path="*" element={<Navigate to="/admin" replace />} />
                </Routes>
            </AuthProvider>
        </ThemeProvider>
    );
}
