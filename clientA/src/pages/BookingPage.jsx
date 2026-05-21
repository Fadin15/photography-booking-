import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { formatCurrency } from '../utils/format';

const PAYMENT_STORAGE_KEY = 'pendingBooking';

const BookingPage = () => {

    const { offeringId } = useParams();

    const navigate = useNavigate();

    const [offering, setOffering] = useState(null);

    const [loading, setLoading] = useState(true);

    const [date, setDate] = useState('');

    const [location, setLocation] = useState('');

    const [session, setSession] = useState('morning');

    const [error, setError] = useState('');

    useEffect(() => {

        const fetchOffering = async () => {

            try {

                const res =
                    await api.get('/offerings');

                const found =
                    res.data.find(

                        o =>
                            String(o.id) ===
                            String(offeringId)
                    );

                if (found) {

                    setOffering(found);

                    setError('');

                } else {

                    setError(
                        'Offering not found'
                    );
                }

            } catch (err) {

                console.error(
                    'Error fetching offering:',
                    err
                );

                setError(
                    'We could not load this offering. Please try again.'
                );

            } finally {

                setLoading(false);
            }
        };

        fetchOffering();

    }, [offeringId]);

    const handleBooking = async (e) => {

        e.preventDefault();

        const token =
            localStorage.getItem('token');

        if (!token) {

            alert(
                'Please sign in to book.'
            );

            navigate('/login');

            return;
        }

        try {

            const res =
                await api.post(

                    '/bookings/check-availability',

                    {
                        offering_id: offering.id,
                        date,
                        session
                    }
                );

            if (!res.data.available) {

                alert(
                    'This slot is already booked'
                );

                return;
            }

            const bookingDetails = {

                offering,

                date,

                session,

                location
            };

            sessionStorage.setItem(

                PAYMENT_STORAGE_KEY,

                JSON.stringify(bookingDetails)
            );

            navigate('/payment', {

                state: bookingDetails
            });

        } catch (err) {

            console.error(err);

            alert(

                err.response?.data?.message ||

                'Error checking availability'
            );
        }
    };

    if (loading) {

        return (

            <div className="page-shell">

                <div className="page-inner surface-card spinner-shell">

                    <div className="spinner-dot"></div>

                </div>

            </div>
        );
    }

    if (error) {

        return (

            <div className="page-shell">

                <div className="page-inner surface-card empty-state">

                    <h3>
                        Unable to open booking
                    </h3>

                    <p>{error}</p>

                    <div className="button-row mt-6 justify-center">

                        <button

                            type="button"

                            onClick={() => navigate('/')}

                            className="primary-button"
                        >

                            Back to Services

                        </button>

                    </div>

                </div>

            </div>
        );
    }

    return (

        <div className="page-shell">

            <div className="page-inner detail-layout">

                <section className="surface-card detail-preview stack-lg">

                    <span className="eyebrow">

                        Booking preview

                    </span>

                    <div className="service-media">

                        <img

                            src={
                                offering.image_url ||

                                'https://via.placeholder.com/600x800?text=Photography'
                            }

                            alt={offering.title}
                        />

                        <span className="service-price">

                            {formatCurrency(offering.price)}

                        </span>

                    </div>

                    <div className="stack-md">

                        <h1 className="page-title">

                            {offering.title}

                        </h1>

                        <p className="muted-copy">

                            {offering.description}

                        </p>

                    </div>

                    <div className="split-metrics">

                        <div className="mini-panel">

                            <span className="mini-label">

                                Photographer

                            </span>

                            <div className="mini-value">

                                {offering.photographer_name}

                            </div>

                        </div>

                        <div className="mini-panel">

                            <span className="mini-label">

                                Session Rate

                            </span>

                            <div className="mini-value">

                                {formatCurrency(offering.price)}

                            </div>

                        </div>

                    </div>

                </section>

                <section className="surface-card detail-card">

                    <div className="stack-md">

                        <span className="eyebrow">

                            Book this service

                        </span>

                        <h2 className="section-heading">

                            Choose your session details

                        </h2>

                        <p className="muted-copy">

                            Once you continue, your details move into the payment step without breaking the shared UI flow.

                        </p>

                    </div>

                    <form
                        onSubmit={handleBooking}
                        className="field-stack"
                    >

                        <div>

                            <label
                                htmlFor="date"
                                className="field-label"
                            >

                                Session date

                            </label>

                            <input

                                type="date"

                                id="date"

                                name="date"

                                required

                                value={date}

                                onChange={(e) =>
                                    setDate(e.target.value)
                                }

                                className="input-field"
                            />

                        </div>

                        <div>

                            <label
                                htmlFor="session"
                                className="field-label"
                            >

                                Session

                            </label>

                            <select

                                id="session"

                                value={session}

                                onChange={(e) =>
                                    setSession(e.target.value)
                                }

                                className="input-field"
                            >

                                <option value="morning">

                                    Morning

                                </option>

                                <option value="evening">

                                    Evening

                                </option>

                                <option value="full_day">

                                    Full Day

                                </option>

                            </select>

                        </div>

                        <div>

                            <label
                                htmlFor="location"
                                className="field-label"
                            >

                                Location

                            </label>

                            <input

                                type="text"

                                id="location"

                                name="location"

                                required

                                value={location}

                                onChange={(e) =>
                                    setLocation(e.target.value)
                                }

                                placeholder="Ex: Sector 17, Chandigarh"

                                className="input-field"
                            />

                        </div>

                        <div className="button-row">

                            <button
                                type="submit"
                                className="primary-button"
                            >

                                Proceed to Payment

                            </button>

                            <button

                                type="button"

                                onClick={() => navigate(-1)}

                                className="ghost-button"
                            >

                                Cancel

                            </button>

                        </div>

                    </form>

                </section>

            </div>

        </div>
    );
};

export default BookingPage;