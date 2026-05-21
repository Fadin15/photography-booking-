const EmptyState = ({ title, description, action }) => {
    return (
        <div className="surface-card empty-state">
            <h3>{title}</h3>
            <p>{description}</p>
            {action && <div className="button-row mt-6 justify-center">{action}</div>}
        </div>
    );
};

export default EmptyState;
