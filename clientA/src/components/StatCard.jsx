const StatCard = ({ label, value, hint }) => {
    return (
        <div className="surface-card stat-card">
            <span className="stat-label">{label}</span>
            <strong className="stat-value">{value}</strong>
            {hint && <p className="stat-hint">{hint}</p>}
        </div>
    );
};

export default StatCard;
