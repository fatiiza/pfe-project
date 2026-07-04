import { useState } from 'react';
import StatusBadge from './StatusBadge';

export default function DataTable({
    columns,
    data = [],
    loading,
    pagination,
    onPageChange,
    onSort,
    sortField,
    sortDirection,
    emptyMessage = 'No records found.',
    rowActions,
    selectable,
    selectedIds = [],
    onSelectChange,
    idField = 'id',
    toolbar,
}) {
    const handleSort = (field) => {
        if (!onSort) return;
        const direction = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc';
        onSort(field, direction);
    };

    const renderSortIcon = (field) => {
        if (sortField !== field) return <i className="bi bi-arrow-down-up ms-1 opacity-25" />;
        return <i className={`bi bi-arrow-${sortDirection === 'asc' ? 'up' : 'down'} ms-1`} />;
    };

    const toggleSelectAll = (e) => {
        if (e.target.checked) {
            onSelectChange?.(data.map((row) => row[idField]));
        } else {
            onSelectChange?.([]);
        }
    };

    const toggleSelect = (id) => {
        if (selectedIds.includes(id)) {
            onSelectChange?.(selectedIds.filter((i) => i !== id));
        } else {
            onSelectChange?.([...selectedIds, id]);
        }
    };

    return (
        <div className="data-table-wrapper">
            {toolbar && <div className="data-table-toolbar">{toolbar}</div>}
            <div className="table-responsive">
                <table className="table data-table mb-0">
                    <thead>
                        <tr>
                            {selectable && (
                                <th style={{ width: 40 }}>
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        checked={data.length > 0 && selectedIds.length === data.length}
                                        onChange={toggleSelectAll}
                                    />
                                </th>
                            )}
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    style={col.width ? { width: col.width } : undefined}
                                    className={col.sortable ? 'cursor-pointer user-select-none' : ''}
                                    onClick={col.sortable ? () => handleSort(col.key) : undefined}
                                >
                                    {col.label}
                                    {col.sortable && renderSortIcon(col.key)}
                                </th>
                            ))}
                            {rowActions && <th style={{ width: 100 }}>Actions</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan={columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)} className="text-center py-5">
                                    <div className="spinner-border text-primary" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                </td>
                            </tr>
                        ) : data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + (selectable ? 1 : 0) + (rowActions ? 1 : 0)} className="text-center py-5 text-muted">
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            data.map((row) => (
                                <tr key={row[idField]}>
                                    {selectable && (
                                        <td>
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                checked={selectedIds.includes(row[idField])}
                                                onChange={() => toggleSelect(row[idField])}
                                            />
                                        </td>
                                    )}
                                    {columns.map((col) => (
                                        <td key={col.key}>
                                            {col.render
                                                ? col.render(row)
                                                : col.type === 'status'
                                                  ? <StatusBadge status={row[col.key]} />
                                                  : row[col.key] ?? '—'}
                                        </td>
                                    ))}
                                    {rowActions && <td>{rowActions(row)}</td>}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {pagination && (
                <div className="data-table-footer">
                    <span>
                        Showing {pagination.from ?? 0}–{pagination.to ?? 0} of {pagination.total ?? 0}
                    </span>
                    <nav>
                        <ul className="pagination pagination-sm mb-0">
                            <li className={`page-item ${pagination.current_page <= 1 ? 'disabled' : ''}`}>
                                <button className="page-link" onClick={() => onPageChange?.(pagination.current_page - 1)} disabled={pagination.current_page <= 1}>
                                    Previous
                                </button>
                            </li>
                            {Array.from({ length: Math.min(pagination.last_page || 1, 5) }, (_, i) => {
                                const page = i + 1;
                                return (
                                    <li key={page} className={`page-item ${pagination.current_page === page ? 'active' : ''}`}>
                                        <button className="page-link" onClick={() => onPageChange?.(page)}>{page}</button>
                                    </li>
                                );
                            })}
                            <li className={`page-item ${pagination.current_page >= pagination.last_page ? 'disabled' : ''}`}>
                                <button className="page-link" onClick={() => onPageChange?.(pagination.current_page + 1)} disabled={pagination.current_page >= pagination.last_page}>
                                    Next
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            )}
        </div>
    );
}
