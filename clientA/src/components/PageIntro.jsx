const PageIntro = ({ eyebrow, title, subtitle, actions }) => {
    return (
        <section className="page-intro">
            <div className="page-intro-copy">
                {eyebrow && <span className="eyebrow">{eyebrow}</span>}
                <h1 className="page-title">{title}</h1>
                {subtitle && <p className="muted-copy">{subtitle}</p>}
            </div>
            {actions && <div className="page-intro-actions">{actions}</div>}
        </section>
    );
};

export default PageIntro;
