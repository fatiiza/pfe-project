export default function ChartCard({ title, children, action }) {
    return (
        <div className="chart-card">
            <div className="chart-card-header">
                <h3>{title}</h3>
                {action}
            </div>
            {children}
        </div>
    );
}
