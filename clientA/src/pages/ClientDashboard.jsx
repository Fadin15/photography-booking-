import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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

const ClientDashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    async function fetchBookings() {
        try {
            const res = await api.get('/bookings');
            setBookings(res.data);
        } catch (err) {
            console.error('Error fetching bookings:', err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleCancel = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this booking?')) return;
        try {
            await api.put(`/bookings/${id}`, { status: 'cancelled' });
            fetchBookings();
        } catch (err) {
            console.error('Error cancelling booking:', err);
            alert('Failed to cancel booking');
        }
    };

    const acceptedBookings = bookings.filter((booking) => booking.status === 'accepted').length;
    const pendingBookings = bookings.filter((booking) => booking.status === 'pending').length;

    return (
        <div className="page-shell">
            <div className="page-inner page-stack">
                <PageIntro
                    eyebrow="Client workspace"
                    title={`Welcome back, ${user.username || 'client'}`}
                    subtitle="Track confirmed sessions, pending requests, and upcoming plans inside the same polished booking environment."
                    actions={<Link to="/" className="ghost-button">Browse More Services</Link>}
                />

                <div className="stats-grid">
                    <StatCard label="All Bookings" value={bookings.length} hint="Every request in one timeline." />
                    <StatCard label="Accepted" value={acceptedBookings} hint="Sessions ready to happen." />
                    <StatCard label="Pending" value={pendingBookings} hint="Awaiting photographer response." />
                </div>

                {loading ? (
                    <div className="surface-card spinner-shell">
                        <div className="spinner-dot"></div>
                    </div>
                ) : bookings.length === 0 ? (
                    <EmptyState
                        title="No bookings yet"
                        description="Your upcoming sessions will appear here once you book a service."
                        action={<Link to="/" className="primary-button">Explore Services</Link>}
                    />
                ) : (
                    <section className="card-grid">
                        {bookings.map((booking) => (
                            <article key={booking.id} className="surface-card service-card">
                                <div className="service-media">
                                    <img
                                        src={booking.image_url || 'https://via.placeholder.com/400x300?text=No+Image'}
                                        alt={booking.offering_title}
                                    />
                                    <span className="service-price">{formatCurrency(booking.price)}</span>
                                </div>
                                <div className="stack-md">
                                    <div className="service-meta">
                                        <span className={`status-pill ${getStatusClass(booking.status)}`}>
                                            {booking.status}
                                        </span>
                                        <span>{formatDisplayDate(booking.date)}</span>
                                    </div>
                                    <div className="stack-md">
                                        <h3>{booking.offering_title}</h3>
                                        <p className="service-text">Shot by {booking.photographer_name} at {booking.location}.</p>
                                    </div>
                                    <div className="inline-meta">
                                        <span>📸 Photographer: {booking.photographer_name}</span>
                                        {booking.photographer_email && (
                                            <span>✉️ Email: {booking.photographer_email}</span>
                                        )}
                                        <span>📍 Location: {booking.location}</span>
                                    </div>
                                    {(booking.status === 'pending' || booking.status === 'accepted') && (
                                        <div className="button-row">
                                            <button
                                                onClick={() => handleCancel(booking.id)}
                                                className="danger-button"
                                            >
                                                Cancel Booking
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </article>
                        ))}
                    </section>
                )}
            </div>
        </div>
    );
};

export default ClientDashboard;
