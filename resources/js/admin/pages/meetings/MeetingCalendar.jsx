import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import adminApi from '../../services/adminApi';

export default function MeetingCalendar() {
    const navigate = useNavigate();
    const [meetings, setMeetings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [month, setMonth] = useState(new Date());

    useEffect(() => {
        adminApi.get('/meetings', {
            params: { month: month.getMonth() + 1, year: month.getFullYear() },
        })
            .then(({ data }) => setMeetings(data.data || data))
            .catch(() => setMeetings([]))
            .finally(() => setLoading(false));
    }, [month]);

    const prevMonth = () => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1));
    const nextMonth = () => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1));

    const upcoming = meetings
        .filter((m) => new Date(m.start_at || m.date) >= new Date())
        .sort((a, b) => new Date(a.start_at || a.date) - new Date(b.start_at || b.date));

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Meetings</h1>
                    <p className="breadcrumb-text mb-0">Schedule and manage client meetings</p>
                </div>
                <button type="button" className="btn btn-admin-primary" onClick={() => navigate('/admin/meetings/new')}>
                    <i className="bi bi-plus-lg me-1" />Schedule Meeting
                </button>
            </div>

            <div className="row g-3">
                <div className="col-lg-4">
                    <div className="admin-card">
                        <div className="admin-card-header d-flex justify-content-between align-items-center">
                            <button type="button" className="btn btn-sm btn-admin-outline" onClick={prevMonth}><i className="bi bi-chevron-left" /></button>
                            <span>{month.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
                            <button type="button" className="btn btn-sm btn-admin-outline" onClick={nextMonth}><i className="bi bi-chevron-right" /></button>
                        </div>
                        <div className="admin-card-body">
                            {loading ? (
                                <div className="text-center py-4"><div className="spinner-border spinner-border-sm" /></div>
                            ) : (
                                <CalendarGrid month={month} meetings={meetings} />
                            )}
                        </div>
                    </div>
                </div>
                <div className="col-lg-8">
                    <div className="admin-card">
                        <div className="admin-card-header">Upcoming Meetings</div>
                        <div className="admin-card-body p-0">
                            {upcoming.length === 0 ? (
                                <p className="text-muted p-3 mb-0">No upcoming meetings</p>
                            ) : (
                                <div className="list-group list-group-flush">
                                    {upcoming.map((m) => (
                                        <div key={m.id} className="list-group-item d-flex justify-content-between align-items-center">
                                            <div>
                                                <strong>{m.title}</strong>
                                                <div className="small text-muted">
                                                    {new Date(m.start_at || m.date).toLocaleString()} · {m.client?.name || m.client_name || 'No client'}
                                                </div>
                                            </div>
                                            <button type="button" className="btn btn-admin-outline btn-sm" onClick={() => navigate(`/admin/meetings/${m.id}/edit`)}>
                                                Edit
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

function CalendarGrid({ month, meetings }) {
    const year = month.getFullYear();
    const m = month.getMonth();
    const firstDay = new Date(year, m, 1).getDay();
    const daysInMonth = new Date(year, m + 1, 0).getDate();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const eventDays = meetings.map((e) => new Date(e.start_at || e.date).getDate());
    const today = new Date();
    const isCurrentMonth = today.getMonth() === m && today.getFullYear() === year;

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(<div key={`e-${i}`} />);
    for (let d = 1; d <= daysInMonth; d++) {
        cells.push(
            <div key={d} className={`day ${isCurrentMonth && d === today.getDate() ? 'today' : ''} ${eventDays.includes(d) ? 'has-event' : ''}`}>{d}</div>
        );
    }

    return (
        <div className="calendar-widget">
            {days.map((d) => <div key={d} className="day-header">{d}</div>)}
            {cells}
        </div>
    );
}
