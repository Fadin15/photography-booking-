import { useState, useEffect } from 'react';
import api from '../utils/api';
import PageIntro from '../components/PageIntro';
import StatCard from '../components/StatCard';
import EmptyState from '../components/EmptyState';
import { formatCurrency, formatDisplayDate } from '../utils/format';

const getStatusClass = (status) => {
    switch (status) {
        case 'accepted':
            return 'tone-accepted';
        case 'pending':
            return 'tone-pending';
        case 'rejected':
            return 'tone-rejected';
        case 'cancelled':
            return 'tone-cancelled';
        default:
            return 'tone-cancelled';
    }
};

const PhotographerDashboard = () => {
    const [offerings, setOfferings] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingOffering, setEditingOffering] = useState(null);
    const [newOffering, setNewOffering] = useState({
        title: '',
        description: '',
        price: '',
        image_url: '',
    });
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    async function fetchOfferings() {
        try {
            const res = await api.get('/offerings/my');
            setOfferings(res.data);
        } catch (err) {
            console.error('Error fetching offerings:', err);
        }
    }

    async function fetchBookings() {
        try {
            const res = await api.get('/bookings');
            setBookings(res.data);
        } catch (err) {
            console.error('Error fetching bookings:', err);
        }
    }

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                await Promise.all([fetchOfferings(), fetchBookings()]);
            } finally {
                setLoading(false);
            }
        };

        loadDashboard();
    }, []);

    const handleAddOffering = async (e) => {
        e.preventDefault();
        try {
            await api.post('/offerings', newOffering);
            setShowAddForm(false);
            setNewOffering({ title: '', description: '', price: '', image_url: '' });
            fetchOfferings();
        } catch (err) {
            console.error('Error adding offering:', err);
            alert('Failed to add offering');
        }
    };

    const handleStartEdit = (offering) => {
        setEditingOffering(offering);
        setShowAddForm(false);
        setTimeout(() => {
            const el = document.getElementById('edit-offering-form');
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    };

    const handleEditOffering = async (e) => {
        e.preventDefault();
        const { id, title, description, price, image_url } = editingOffering;
        try {
            await api.put(`/offerings/${id}`, { title, description, price, image_url });
            setEditingOffering(null);
            fetchOfferings();
        } catch (err) {
            console.error('Error updating offering:', err);
            alert('Failed to update offering');
        }
    };

    const handleDeleteOffering = async (id) => {
        if (!window.confirm('Are you sure you want to delete this offering?')) return;
        try {
            await api.delete(`/offerings/${id}`);
            fetchOfferings();
        } catch (err) {
            console.error('Error deleting offering:', err);
        }
    };

    const handleBookingStatus = async (id, status) => {
        try {
            await api.put(`/bookings/${id}`, { status });
            fetchBookings();
        } catch (err) {
            console.error('Error updating booking:', err);
        }
    };

    const pendingRequests = bookings.filter((booking) => booking.status === 'pending').length;
    const acceptedRequests = bookings.filter((booking) => booking.status === 'accepted').length;

    return (
        <div className="page-shell">
            <div className="page-inner page-stack">
                <PageIntro
                    eyebrow="Photographer workspace"
                    title={`Build your next shoot, ${user.username || 'creator'}`}
                    subtitle="Manage your digital storefront, publish offers, and respond to incoming requests from one consistent control room."
                    actions={(
                        <button
                            onClick={() => {
                                setShowAddForm(!showAddForm);
                                setEditingOffering(null);
                            }}
                            type="button"
                            className={showAddForm ? 'ghost-button' : 'primary-button'}
                        >
                            {showAddForm ? 'Close Form' : 'Add New Offering'}
                        </button>
                    )}
                />

                <div className="stats-grid">
                    <StatCard label="Live Offerings" value={offerings.length} hint="Services currently visible in the marketplace." />
                    <StatCard label="Pending Requests" value={pendingRequests} hint="Sessions waiting on your response." />
                    <StatCard label="Accepted Sessions" value={acceptedRequests} hint="Confirmed bookings ready to execute." />
                </div>

                {showAddForm && (
                    <section className="surface-card form-shell">
                        <div className="section-heading-row">
                            <div className="stack-md">
                                <span className="eyebrow">New service</span>
                                <h2 className="section-heading">Add an offering to your storefront</h2>
                            </div>
                            <p className="muted-copy section-caption">
                                New services inherit the same card styling instantly when they appear on the home page.
                            </p>
                        </div>
                        <form onSubmit={handleAddOffering} className="grid gap-4 md:grid-cols-2">
                            <div className="md:col-span-2">
                                <label htmlFor="title" className="field-label">Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    id="title"
                                    value={newOffering.title}
                                    onChange={(e) => setNewOffering({ ...newOffering, title: e.target.value })}
                                    required
                                    className="input-field"
                                    placeholder="Ex: Cinematic engagement shoot"
                                />
                            </div>

                            <div>
                                <label htmlFor="price" className="field-label">Price</label>
                                <input
                                    type="number"
                                    name="price"
                                    id="price"
                                    value={newOffering.price}
                                    onChange={(e) => setNewOffering({ ...newOffering, price: e.target.value })}
                                    required
                                    className="input-field"
                                    placeholder="18000"
                                />
                            </div>

                            <div>
                                <label htmlFor="image_url" className="field-label">Image URL</label>
                                <input
                                    type="text"
                                    name="image_url"
                                    id="image_url"
                                    value={newOffering.image_url}
                                    onChange={(e) => setNewOffering({ ...newOffering, image_url: e.target.value })}
                                    className="input-field"
                                    placeholder="https://..."
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label htmlFor="description" className="field-label">Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    rows={4}
                                    value={newOffering.description}
                                    onChange={(e) => setNewOffering({ ...newOffering, description: e.target.value })}
                                    className="textarea-field"
                                    placeholder="Describe the mood, deliverables, and experience."
                                />
                            </div>

                            <div className="md:col-span-2 button-row">
                                <button type="submit" className="primary-button">Publish Offering</button>
                            </div>
                        </form>
                    </section>
                )}

                {editingOffering && (
                    <section className="surface-card form-shell" id="edit-offering-form">
                        <div className="section-heading-row">
                            <div className="stack-md">
                                <span className="eyebrow">Edit service</span>
                                <h2 className="section-heading">Modify your offering details</h2>
                            </div>
                            <button
                                type="button"
                                onClick={() => setEditingOffering(null)}
                                className="ghost-button"
                            >
                                Cancel Edit
                            </button>
                        </div>
                        <form onSubmit={handleEditOffering} className="grid gap-4 md:grid-cols-2">
                            <div className="md:col-span-2">
                                <label htmlFor="edit-title" className="field-label">Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    id="edit-title"
                                    value={editingOffering.title}
                                    onChange={(e) => setEditingOffering({ ...editingOffering, title: e.target.value })}
                                    required
                                    className="input-field"
                                    placeholder="Ex: Cinematic engagement shoot"
                                />
                            </div>

                            <div>
                                <label htmlFor="edit-price" className="field-label">Price (₹)</label>
                                <input
                                    type="number"
                                    name="price"
                                    id="edit-price"
                                    value={editingOffering.price}
                                    onChange={(e) => setEditingOffering({ ...editingOffering, price: e.target.value })}
                                    required
                                    className="input-field"
                                    placeholder="18000"
                                />
                            </div>

                            <div>
                                <label htmlFor="edit-image_url" className="field-label">Image URL</label>
                                <input
                                    type="text"
                                    name="image_url"
                                    id="edit-image_url"
                                    value={editingOffering.image_url || ''}
                                    onChange={(e) => setEditingOffering({ ...editingOffering, image_url: e.target.value })}
                                    className="input-field"
                                    placeholder="https://..."
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label htmlFor="edit-description" className="field-label">Description</label>
                                <textarea
                                    id="edit-description"
                                    name="description"
                                    rows={4}
                                    value={editingOffering.description || ''}
                                    onChange={(e) => setEditingOffering({ ...editingOffering, description: e.target.value })}
                                    className="textarea-field"
                                    placeholder="Describe the mood, deliverables, and experience."
                                />
                            </div>

                            <div className="md:col-span-2 button-row">
                                <button type="submit" className="primary-button">Save Changes</button>
                                <button type="button" onClick={() => setEditingOffering(null)} className="ghost-button">Cancel</button>
                            </div>
                        </form>
                    </section>
                )}

                <section className="surface-card section-panel">
                    <div className="section-heading-row">
                        <div className="stack-md">
                            <span className="eyebrow">My offerings</span>
                            <h2 className="section-heading">Your storefront cards</h2>
                        </div>
                        <p className="muted-copy section-caption">
                            These cards match the marketplace styling exactly so you can manage what clients see without context switching.
                        </p>
                    </div>

                    {loading ? (
                        <div className="spinner-shell">
                            <div className="spinner-dot"></div>
                        </div>
                    ) : offerings.length === 0 ? (
                        <EmptyState
                            title="No offerings published"
                            description="Use the form above to add your first service and it will appear on the home page feed."
                        />
                    ) : (
                        <div className="card-grid">
                            {offerings.map((offering) => (
                                <article key={offering.id} className="surface-card service-card">
                                    <div className="service-media">
                                        <img
                                            src={offering.image_url || 'https://via.placeholder.com/400x300?text=No+Image'}
                                            alt={offering.title}
                                        />
                                        <span className="service-price">{formatCurrency(offering.price)}</span>
                                    </div>
                                    <div className="stack-md">
                                        <h3>{offering.title}</h3>
                                        <p className="service-text">{offering.description}</p>
                                        <div className="button-row">
                                            <button
                                                onClick={() => handleStartEdit(offering)}
                                                className="secondary-button"
                                                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                                            >
                                                ✏️ Edit
                                            </button>
                                            <button
                                                onClick={() => handleDeleteOffering(offering.id)}
                                                className="danger-button"
                                                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                                            >
                                                🗑️ Delete
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                <section className="surface-card section-panel">
                    <div className="section-heading-row">
                        <div className="stack-md">
                            <span className="eyebrow">Incoming requests</span>
                            <h2 className="section-heading">Booking requests in your pipeline</h2>
                        </div>
                        <p className="muted-copy section-caption">
                            Accept or reject requests without leaving the same workspace styling used across the app.
                        </p>
                    </div>

                    {loading ? (
                        <div className="spinner-shell">
                            <div className="spinner-dot"></div>
                        </div>
                    ) : bookings.length === 0 ? (
                        <EmptyState
                            title="No booking requests yet"
                            description="Once clients begin booking your services, each request will appear here with the same visual treatment as the rest of the product."
                        />
                    ) : (
                        <div className="card-grid">
                            {bookings.map((booking) => (
                                <article key={booking.id} className="surface-card service-card">
                                    <div className="stack-md">
                                        <div className="service-meta">
                                            <span className={`status-pill ${getStatusClass(booking.status)}`}>{booking.status}</span>
                                            <span>{formatCurrency(booking.price)}</span>
                                        </div>
                                        <h3>{booking.offering_title}</h3>
                                        <div className="inline-meta">
                                            <span>Client: {booking.client_name}</span>
                                            <span>Date: {formatDisplayDate(booking.date)}</span>
                                            <span>Location: {booking.location}</span>
                                        </div>
                                        {booking.status === 'pending' && (
                                            <div className="button-row">
                                                <button
                                                    onClick={() => handleBookingStatus(booking.id, 'accepted')}
                                                    className="primary-button"
                                                >
                                                    Accept
                                                </button>
                                                <button
                                                    onClick={() => handleBookingStatus(booking.id, 'rejected')}
                                                    className="danger-button"
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        )}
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

export default PhotographerDashboard;
