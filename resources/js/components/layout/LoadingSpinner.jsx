export default function LoadingSpinner({ minHeight = '300px' }) {
    return (
        <div className="loading-spinner" style={{ minHeight }}>
            <div className="spinner-ring" role="status">
                <span className="visually-hidden">Loading...</span>
            </div>
        </div>
    );
}
