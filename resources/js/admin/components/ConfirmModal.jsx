export default function ConfirmModal({ show, title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', variant = 'danger', loading, onConfirm, onCancel }) {
    if (!show) return null;

    return (
        <>
            <div className="modal fade show d-block" tabIndex="-1" role="dialog">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header border-0 pb-0">
                            <h5 className="modal-title">{title}</h5>
                            <button type="button" className="btn-close" onClick={onCancel} aria-label="Close" />
                        </div>
                        <div className="modal-body">
                            <p className="mb-0 text-muted">{message}</p>
                        </div>
                        <div className="modal-footer border-0">
                            <button type="button" className="btn btn-admin-outline" onClick={onCancel} disabled={loading}>
                                {cancelLabel}
                            </button>
                            <button
                                type="button"
                                className={`btn btn-${variant}`}
                                onClick={onConfirm}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <span className="spinner-border spinner-border-sm me-2" role="status" />
                                        Processing...
                                    </>
                                ) : (
                                    confirmLabel
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="modal-backdrop fade show" />
        </>
    );
}
