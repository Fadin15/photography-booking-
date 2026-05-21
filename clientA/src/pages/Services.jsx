import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import EmptyState from '../components/EmptyState';
import { formatCurrency } from '../utils/format';

const Services = () => {
    const [offerings, setOfferings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Filter, search, and sort states
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedPhotographer, setSelectedPhotographer] = useState('');
    const [priceRange, setPriceRange] = useState('');
    const [sortBy, setSortBy] = useState('default');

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

    // Dynamically extract distinct photographer names
    const photographers = [...new Set(offerings.map(o => o.photographer_name))].filter(Boolean);

    // Filtering logic
    const filteredOfferings = offerings.filter((offering) => {
        // 1. Search Query Match
        const matchesSearch = 
            offering.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            offering.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            offering.photographer_name?.toLowerCase().includes(searchQuery.toLowerCase());

        // 2. Photographer Match
        const matchesPhotographer = !selectedPhotographer || offering.photographer_name === selectedPhotographer;

        // 3. Price Range Match
        let matchesPrice = true;
        if (priceRange === 'under-5k') {
            matchesPrice = Number(offering.price) < 5000;
        } else if (priceRange === '5k-15k') {
            matchesPrice = Number(offering.price) >= 5000 && Number(offering.price) <= 15000;
        } else if (priceRange === 'above-15k') {
            matchesPrice = Number(offering.price) > 15000;
        }

        return matchesSearch && matchesPhotographer && matchesPrice;
    });

    // Sorting logic
    const sortedOfferings = [...filteredOfferings].sort((a, b) => {
        if (sortBy === 'price-asc') {
            return Number(a.price) - Number(b.price);
        }
        if (sortBy === 'price-desc') {
            return Number(b.price) - Number(a.price);
        }
        if (sortBy === 'alphabetical') {
            return a.title.localeCompare(b.title);
        }
        return 0; // Default order
    });

    const handleResetFilters = () => {
        setSearchQuery('');
        setSelectedPhotographer('');
        setPriceRange('');
        setSortBy('default');
    };

    return (
        <div className="page-shell">
            <div className="page-inner page-stack">
                <section className="surface-card section-panel">
                    <div className="section-heading-row">
                        <div className="stack-md">
                            <span className="eyebrow">✨ Available Photography Services</span>
                            <h1 className="section-heading">Live offerings pulled directly from your database 📸</h1>
                        </div>
                        <p className="muted-copy section-caption">
                            Each card is styled inside the same modern glass system, so the marketplace matches the dashboards and checkout experience.
                        </p>
                    </div>

                    {!loading && !error && offerings.length > 0 && (
                        <div className="filter-panel">
                            <div className="filter-group">
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="🔍 Search services, descriptions or creators..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <div className="filter-group">
                                <select
                                    className="select-field"
                                    value={selectedPhotographer}
                                    onChange={(e) => setSelectedPhotographer(e.target.value)}
                                >
                                    <option value="">All Photographers 👤</option>
                                    {photographers.map((name) => (
                                        <option key={name} value={name}>
                                            {name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="filter-group">
                                <select
                                    className="select-field"
                                    value={priceRange}
                                    onChange={(e) => setPriceRange(e.target.value)}
                                >
                                    <option value="">All Prices 💰</option>
                                    <option value="under-5k">Under ₹5,000 📉</option>
                                    <option value="5k-15k">₹5,000 - ₹15,000 🏷️</option>
                                    <option value="above-15k">Above ₹15,000 📈</option>
                                </select>
                            </div>
                            <div className="filter-group">
                                <select
                                    className="select-field"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="default">Sort: Default ⚙️</option>
                                    <option value="price-asc">Price: Low to High 💸</option>
                                    <option value="price-desc">Price: High to Low 💎</option>
                                    <option value="alphabetical">Name: A to Z 🔤</option>
                                </select>
                            </div>
                        </div>
                    )}

                    {loading ? (
                        <div className="spinner-shell">
                            <div className="spinner-dot"></div>
                        </div>
                    ) : error ? (
                        <EmptyState
                            title="The offerings feed is offline"
                            description={error}
                            action={
                                <button type="button" className="ghost-button" onClick={() => window.location.reload()}>
                                    Retry
                                </button>
                            }
                        />
                    ) : offerings.length === 0 ? (
                        <EmptyState
                            title="No services available yet"
                            description="Seed some offerings or add them from a photographer account and they will appear here automatically."
                        />
                    ) : sortedOfferings.length === 0 ? (
                        <EmptyState
                            title="No services match your filters"
                            description="Try adjusting your search query, photographer selection, or price range filters to find other options."
                            action={
                                <button type="button" className="ghost-button" onClick={handleResetFilters}>
                                    Reset Filters
                                </button>
                            }
                        />
                    ) : (
                        <div className="card-grid">
                            {sortedOfferings.map((offering) => (
                                <article key={offering.id} className="surface-card service-card">
                                    <div className="service-media">
                                        <img
                                            src={offering.image_url || 'https://via.placeholder.com/400x300?text=No+Image'}
                                            alt={offering.title}
                                        />
                                        <span className="service-price">{formatCurrency(offering.price)}</span>
                                    </div>
                                    <div className="stack-md">
                                        <div className="stack-md">
                                            <h3>{offering.title}</h3>
                                            <p className="service-text">{offering.description}</p>
                                        </div>
                                        <div className="service-meta">
                                            <span>By {offering.photographer_name}</span>
                                            <Link to={`/booking/${offering.id}`} className="primary-button">
                                                Book Now 📅
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default Services;
