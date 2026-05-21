import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import StatCard from '../components/StatCard';

const featureList = [
    {
        title: 'Verified talent roster 🌟',
        description: 'Every profile feels premium because the marketplace is curated for quality, speed, and presentation.',
    },
    {
        title: 'Fast booking momentum ⚡',
        description: 'Move from discovery to date selection and secure payment without leaving the same polished flow.',
    },
    {
        title: 'Secure Razorpay checkout 💳',
        description: 'Complete payments instantly with fully integrated Razorpay checkout for absolute peace of mind.',
    },
    {
        title: 'Studio-grade control 🎛️',
        description: 'Clients, photographers, and admins all work inside one shared experience with aligned design language.',
    },
];

const Home = () => {
    const [offerings, setOfferings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchOfferings = async () => {
            try {
                const res = await api.get('/offerings');
                setOfferings(res.data);
                setError('');
            } catch (err) {
                console.error('Error fetching offerings:', err);
                setError('We could not reach the live offerings feed. Make sure the backend is running on port 5000.');
            } finally {
                setLoading(false);
            }
        };

        fetchOfferings();
    }, []);

    return (
        <div className="page-shell">
            <div className="page-inner page-stack">
                <section className="hero-layout">
                    <div className="surface-card hero-copy">
                        <div className="stack-lg">
                            <span className="eyebrow">Modern booking experience</span>
                            <div className="stack-md">
                                <h1 className="display-title">
                                    Discover the right <span className="accent-text">photographer</span> for every shoot.
                                </h1>
                                <p className="muted-copy">
                                    PhotographyBookings now feels like one unified digital studio: cinematic discovery, fast booking, secure Razorpay checkout, and polished account workflows all inside the same modern interface.
                                </p>
                            </div>
                            <div className="button-row">
                                <Link to="/services" className="primary-button">Browse Live Services 🚀</Link>
                                <Link to="/signup" className="secondary-button">Launch Your Account ✨</Link>
                                <Link to="/login" className="ghost-button">Open Workspace 🔑</Link>
                            </div>
                        </div>

                        <div className="stats-grid">
                            <StatCard
                                label="Live Services 📊"
                                value={loading ? '...' : offerings.length}
                                hint="Database-backed offerings shown in real time."
                            />
                            <StatCard
                                label="Booking Flow ⚡"
                                value="Instant"
                                hint="Discovery, booking, payment, and tracking share one product shell."
                            />
                            <StatCard
                                label="Visual Style 🎨"
                                value="Premium"
                                hint="Dark glass panels, bright accents, and premium spacing across every page."
                            />
                        </div>
                    </div>
                </section>

                <section className="surface-card section-panel">
                    <div className="section-heading-row">
                        <div className="stack-md">
                            <span className="eyebrow">Why it feels better</span>
                            <h2 className="section-heading">A consistent interface from first click to final confirmation.</h2>
                        </div>
                        <p className="muted-copy section-caption">
                            Instead of separate-looking screens, every step now follows the same card language, typography, and accent colors so the product feels designed as one system.
                        </p>
                    </div>
                    <div className="feature-grid">
                        {featureList.map((feature) => (
                            <div key={feature.title} className="surface-card feature-card">
                                <div className="feature-icon">
                                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M4 13l4 4L20 5" />
                                    </svg>
                                </div>
                                <h3>{feature.title}</h3>
                                <p className="muted-copy mt-3">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Home;
