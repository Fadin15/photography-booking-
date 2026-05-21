import { useEffect } from 'react';

import { useLocation, useNavigate } from 'react-router-dom';

import api from '../utils/api';

import {

    formatCurrency,

    formatDisplayDate

} from '../utils/format';

const PAYMENT_STORAGE_KEY =
    'pendingBooking';

const getStoredBooking = () => {

    try {

        return JSON.parse(

            sessionStorage.getItem(
                PAYMENT_STORAGE_KEY
            ) || 'null'
        );

    } catch {

        return null;
    }
};

const PaymentPage = () => {

    const { state } =
        useLocation();

    const navigate =
        useNavigate();

    const bookingDetails =

        state?.offering &&

        state?.date &&

        state?.session &&

        state?.location

            ? state

            : getStoredBooking();

    useEffect(() => {

        if (

            state?.offering &&

            state?.date &&

            state?.session &&

            state?.location
        ) {

            sessionStorage.setItem(

                PAYMENT_STORAGE_KEY,

                JSON.stringify(state)
            );
        }

    }, [state]);

    const offering =
        bookingDetails?.offering;

    const date =
        bookingDetails?.date;

    const session =
        bookingDetails?.session;

    const location =
        bookingDetails?.location;

    if (!offering) {

        return (

            <div className="page-shell">

                <div className="page-inner surface-card empty-state">

                    <h3>
                        Missing booking details
                    </h3>

                    <p>

                        Start from a service page so we know which session you want to book.

                    </p>

                    <div className="button-row mt-6 justify-center">

                        <button

                            type="button"

                            onClick={() => navigate('/')}
                        className="primary-button"
                        >

                            Browse Services

                        </button>

                    </div>

                </div>

            </div>
        );
    }

const handlePayment = async () => {

    try {

        const { data: order } =

            await api.post(

                '/payments/create-order',

                {
                    amount:
                        offering.price
                }
            );

        if (!window.Razorpay) {

            alert(
                'Razorpay SDK failed'
            );

            return;
        }

        const options = {

            key:
                import.meta.env
                .VITE_RAZORPAY_KEY,

            amount:
                order.amount,

            currency:
                order.currency,

            name:
                'Photography Booking',

            description:
                offering.title,

            order_id:
                order.id,

            handler:
                async function (response) {

                    try {

                        const verifyResponse =

                            await api.post(

                                '/payments/verify-payment',

                                {

                                    razorpay_order_id:
                                        response.razorpay_order_id,

                                    razorpay_payment_id:
                                        response.razorpay_payment_id,

                                    razorpay_signature:
                                        response.razorpay_signature,

                                    bookingData: {

                                        offering_id:
                                            offering.id,

                                        date,

                                        session,

                                        location
                                    }
                                }
                            );

                        if (
                            verifyResponse.data.success
                        ) {

                            sessionStorage.removeItem(
                                PAYMENT_STORAGE_KEY
                            );

                            alert(
                                verifyResponse.data.message ||

                                'Payment successful and booking confirmed'
                            );

                            navigate(
                                '/client/dashboard'
                            );

                        } else {

                            alert(

                                verifyResponse.data.message ||

                                'Payment verification failed'
                            );
                        }

                    } catch (err) {

                        console.error(err);

                        alert(

                            err.response?.data?.message ||

                            'Payment verification failed'
                        );
                    }
                },

            theme: {
                color: '#63f5ff'
            }
        };

        const razorpay =
            new window.Razorpay(options);

        razorpay.open();

    } catch (err) {

        console.error(err);

        alert(
            'Payment failed'
        );
    }
};
    

    return (

        <div className="page-shell">

            <div className="page-inner detail-layout">

                <section className="surface-card detail-preview stack-lg">

                    <span className="eyebrow">

                        Payment summary

                    </span>

                    <div className="service-media">

                        <img

                            src={
                                offering.image_url ||

                                'https://via.placeholder.com/150'
                            }

                            alt={offering.title}
                        />

                        <span className="service-price">

                            {formatCurrency(
                                offering.price
                            )}

                        </span>

                    </div>

                    <div className="stack-md">

                        <h1 className="page-title">

                            {offering.title}

                        </h1>

                        <p className="muted-copy">

                            Secure checkout for a fully styled booking experience.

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

                                Date

                            </span>

                            <div className="mini-value">

                                {formatDisplayDate(date)}

                            </div>

                        </div>

                        <div className="mini-panel">

                            <span className="mini-label">

                                Session

                            </span>

                            <div className="mini-value">

                                {session}

                            </div>

                        </div>

                        <div className="mini-panel">

                            <span className="mini-label">

                                Location

                            </span>

                            <div className="mini-value">

                                {location}

                            </div>

                        </div>

                        <div className="mini-panel">

                            <span className="mini-label">

                                Amount

                            </span>

                            <div className="mini-value">

                                {formatCurrency(
                                    offering.price
                                )}

                            </div>

                        </div>

                    </div>

                </section>

                <section className="surface-card detail-card">

                    <div className="stack-md">

                        <span className="eyebrow">

                            Checkout

                        </span>

                        <h2 className="section-heading">

                            Finish your payment

                        </h2>

                        <p className="muted-copy">

                            The payment step keeps the same premium card styling while handing off securely to Razorpay.

                        </p>

                    </div>

                    <div className="surface-card summary-card">

                        <h3>
                            What happens next
                        </h3>

                        <div className="stack-md mt-4">

                            <p className="muted-copy">

                                1. Razorpay opens with the correct amount for this offering.

                            </p>

                            <p className="muted-copy">

                                2. After successful payment, the booking is created on the server.

                            </p>

                            <p className="muted-copy">

                                3. You land back in your client dashboard with the confirmed request.

                            </p>

                        </div>

                    </div>

                    <div className="button-row">

                        <button

                            onClick={handlePayment}

                            className="primary-button"
                        >

                            Pay {

                                formatCurrency(
                                    offering.price
                                )
                            }

                        </button>

                        <button

                            onClick={() =>
                                navigate(
                                    '/booking/' +
                                    offering.id
                                )
                            }

                            className="ghost-button"
                        >

                            Back to Booking

                        </button>

                    </div>

                </section>

            </div>

        </div>
    );
};

export default PaymentPage;