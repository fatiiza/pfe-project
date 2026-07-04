import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import adminApi from '../services/adminApi';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import StatusBadge from '../components/StatusBadge';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
        x: { grid: { display: false } },
        y: { grid: { color: 'rgba(148, 163, 184, 0.15)' }, beginAtZero: true },
    },
};

function CalendarWidget({ events = [] }) {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const eventDays = events.map((e) => new Date(e.start || e.date).getDate());

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(<div key={`e-${i}`} />);
    for (let d = 1; d <= daysInMonth; d++) {
        const isToday = d === now.getDate();
        const hasEvent = eventDays.includes(d);
        cells.push(
            <div key={d} className={`day ${isToday ? 'today' : ''} ${hasEvent ? 'has-event' : ''}`}>{d}</div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
                <strong>{now.toLocaleString('default', { month: 'long', year: 'numeric' })}</strong>
                <Link to="/admin/meetings" className="small text-decoration-none">View all</Link>
            </div>
            <div className="calendar-widget">
                {days.map((d) => <div key={d} className="day-header">{d}</div>)}
                {cells}
            </div>
        </div>
    );
}

export default function Dashboard() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        adminApi.get('/dashboard')
            .then(({ data: res }) => setData(res))
            .catch(() => setData(null))
            .finally(() => setLoading(false));
    }, []);

    const stats = data?.stats || {
        revenue: { value: '$0', change: '0%', type: 'positive' },
        clients: { value: 0, change: '0%', type: 'positive' },
        requests: { value: 0, change: '0%', type: 'positive' },
        meetings: { value: 0, change: '0%', type: 'positive' },
    };

    const revenueChart = {
        labels: data?.charts?.revenue?.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Revenue',
            data: data?.charts?.revenue?.data || [0, 0, 0, 0, 0, 0],
            borderColor: '#5B5FEF',
            backgroundColor: 'rgba(91, 95, 239, 0.1)',
            fill: true,
            tension: 0.4,
        }],
    };

    const requestsChart = {
        labels: data?.charts?.requests?.labels || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Requests',
            data: data?.charts?.requests?.data || [0, 0, 0, 0, 0, 0, 0],
            backgroundColor: '#8B5CF6',
            borderRadius: 6,
        }],
    };

    const clientsChart = {
        labels: data?.charts?.clients?.labels || ['New', 'Active', 'Inactive'],
        datasets: [{
            data: data?.charts?.clients?.data || [0, 0, 0],
            backgroundColor: ['#5B5FEF', '#10B981', '#64748B'],
        }],
    };

    const recentActivity = data?.recent_activity || [];
    const latestRequests = data?.latest_requests || [];
    const upcomingMeetings = data?.upcoming_meetings || [];

    if (loading) {
        return (
            <div className="admin-spinner">
                <div className="spinner-border text-primary" role="status" />
            </div>
        );
    }

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Dashboard</h1>
                    <p className="breadcrumb-text mb-0">Welcome back! Here's what's happening today.</p>
                </div>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-sm-6 col-xl-3">
                    <StatCard icon="bi-currency-dollar" iconBg="linear-gradient(135deg, #5B5FEF, #7C4DFF)" label="Total Revenue" value={stats.revenue?.value} change={stats.revenue?.change} changeType={stats.revenue?.type} />
                </div>
                <div className="col-sm-6 col-xl-3">
                    <StatCard icon="bi-people" iconBg="linear-gradient(135deg, #10B981, #059669)" label="Total Clients" value={stats.clients?.value} change={stats.clients?.change} changeType={stats.clients?.type} />
                </div>
                <div className="col-sm-6 col-xl-3">
                    <StatCard icon="bi-inbox" iconBg="linear-gradient(135deg, #F59E0B, #D97706)" label="Open Requests" value={stats.requests?.value} change={stats.requests?.change} changeType={stats.requests?.type} />
                </div>
                <div className="col-sm-6 col-xl-3">
                    <StatCard icon="bi-calendar-event" iconBg="linear-gradient(135deg, #8B5CF6, #7C4DFF)" label="Upcoming Meetings" value={stats.meetings?.value} change={stats.meetings?.change} changeType={stats.meetings?.type} />
                </div>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-lg-8">
                    <ChartCard title="Revenue Overview">
                        <div style={{ height: 280 }}>
                            <Line data={revenueChart} options={chartOptions} />
                        </div>
                    </ChartCard>
                </div>
                <div className="col-lg-4">
                    <ChartCard title="Client Distribution">
                        <div style={{ height: 280 }}>
                            <Doughnut data={clientsChart} options={{ ...chartOptions, scales: undefined }} />
                        </div>
                    </ChartCard>
                </div>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-lg-6">
                    <ChartCard title="Weekly Requests">
                        <div style={{ height: 240 }}>
                            <Bar data={requestsChart} options={chartOptions} />
                        </div>
                    </ChartCard>
                </div>
                <div className="col-lg-6">
                    <div className="admin-card h-100">
                        <div className="admin-card-header">Calendar</div>
                        <div className="admin-card-body">
                            <CalendarWidget events={upcomingMeetings} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-3">
                <div className="col-lg-6">
                    <div className="admin-card h-100">
                        <div className="admin-card-header d-flex justify-content-between">
                            Recent Activity
                            <Link to="/admin/requests" className="small text-decoration-none fw-normal">View all</Link>
                        </div>
                        <div className="admin-card-body">
                            {recentActivity.length === 0 ? (
                                <p className="text-muted small mb-0">No recent activity</p>
                            ) : (
                                <div className="timeline">
                                    {recentActivity.slice(0, 6).map((item, i) => (
                                        <div key={item.id || i} className="timeline-item">
                                            <time>{new Date(item.created_at).toLocaleString()}</time>
                                            <p>{item.description || item.message}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="admin-card h-100">
                        <div className="admin-card-header d-flex justify-content-between">
                            Latest Requests
                            <Link to="/admin/requests" className="small text-decoration-none fw-normal">View all</Link>
                        </div>
                        <div className="admin-card-body p-0">
                            <div className="table-responsive">
                                <table className="table mb-0">
                                    <tbody>
                                        {latestRequests.length === 0 ? (
                                            <tr><td className="text-muted small p-3">No requests yet</td></tr>
                                        ) : (
                                            latestRequests.slice(0, 5).map((req) => (
                                                <tr key={req.id}>
                                                    <td className="ps-3">
                                                        <Link to={`/admin/requests/${req.id}`} className="text-decoration-none fw-medium">
                                                            {req.title || req.reference || `#${req.id}`}
                                                        </Link>
                                                        <div className="small text-muted">{req.client?.name || req.client_name}</div>
                                                    </td>
                                                    <td className="text-end pe-3"><StatusBadge status={req.status} /></td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
