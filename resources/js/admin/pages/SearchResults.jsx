import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import adminApi from '../services/adminApi';
import StatusBadge from '../components/StatusBadge';

const TYPE_ICONS = {
    client: 'bi-people',
    request: 'bi-inbox',
    payment: 'bi-credit-card',
    blog: 'bi-journal-text',
    portfolio: 'bi-briefcase',
    contact: 'bi-chat-dots',
};

const TYPE_LINKS = {
    client: (id) => `/admin/clients/${id}`,
    request: (id) => `/admin/requests/${id}`,
    payment: (id) => `/admin/payments/${id}`,
    blog: (id) => `/admin/blog/${id}/edit`,
    portfolio: (id) => `/admin/portfolio/${id}/edit`,
    contact: () => '/admin/contacts',
};

export default function SearchResults() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            return;
        }
        setLoading(true);
        adminApi.get('/search', { params: { q: query } })
            .then(({ data }) => setResults(data.data || data.results || data || []))
            .catch(() => setResults([]))
            .finally(() => setLoading(false));
    }, [query]);

    const grouped = results.reduce((acc, item) => {
        const type = item.type || 'other';
        if (!acc[type]) acc[type] = [];
        acc[type].push(item);
        return acc;
    }, {});

    return (
        <>
            <div className="page-header">
                <div>
                    <h1>Search Results</h1>
                    <p className="breadcrumb-text mb-0">
                        {query ? `Results for "${query}"` : 'Enter a search term in the top navigation'}
                    </p>
                </div>
            </div>

            {loading ? (
                <div className="admin-spinner"><div className="spinner-border text-primary" /></div>
            ) : !query ? (
                <div className="admin-card"><div className="admin-card-body text-center text-muted py-5">Use the search bar to find clients, requests, payments, and more.</div></div>
            ) : results.length === 0 ? (
                <div className="admin-card"><div className="admin-card-body text-center text-muted py-5">No results found for "{query}"</div></div>
            ) : (
                Object.entries(grouped).map(([type, items]) => (
                    <div key={type} className="admin-card mb-3">
                        <div className="admin-card-header text-capitalize">{type}s ({items.length})</div>
                        <div className="list-group list-group-flush">
                            {items.map((item) => {
                                const linkFn = TYPE_LINKS[type];
                                const href = linkFn ? linkFn(item.id) : '#';
                                return (
                                    <Link key={`${type}-${item.id}`} to={href} className="list-group-item list-group-item-action d-flex align-items-center gap-3">
                                        <div className="stat-card-icon mb-0" style={{ width: 40, height: 40, fontSize: '1rem', background: 'rgba(37, 99, 235, 0.1)', color: 'var(--admin-primary)' }}>
                                            <i className={`bi ${TYPE_ICONS[type] || 'bi-search'}`} />
                                        </div>
                                        <div className="flex-grow-1">
                                            <strong>{item.title || item.name || item.reference}</strong>
                                            {item.subtitle && <div className="small text-muted">{item.subtitle}</div>}
                                        </div>
                                        {item.status && <StatusBadge status={item.status} />}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))
            )}
        </>
    );
}
