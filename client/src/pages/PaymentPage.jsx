import { useLocation, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const PaymentPage = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { offering, date, location } = state || {};

    if (!offering) return <div>Invalid booking details.</div>;

   const handlePayment = async () => {

    try {

        const { data: order } = await api.post(
            '/payments/create-order',
            {
                amount: offering.price
            }
        );

        if (!window.Razorpay) {

            alert('Razorpay SDK failed');

            return;
        }

        const options = {

            key: import.meta.env.VITE_RAZORPAY_KEY,

            amount: order.amount,

            currency: order.currency,

            name: "Photography Booking",

            description: offering.title,

            order_id: order.id,

            handler: async function (response) {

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

                        offering_id: offering.id,

                        date,

                        location
                    }
                }
            );

        if (verifyResponse.data.success) {

            alert('Payment successful');

            navigate('/client/dashboard');

        } else {

            alert('Payment verification failed');
        }

    } catch (err) {

        console.error(err);

        alert('Payment verification failed');
    }
},

            theme: {
                color: "#16a34a"
            }
        };

        const razorpay =
            new window.Razorpay(options);

        razorpay.open();

    } catch (err) {

        console.error(err);

        alert('Payment failed');
    }
};

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
                        Complete Your Payment
                    </h2>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                        Securely pay for your photography session.
                    </p>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-lg mb-6">
                    <div className="px-4 py-5 sm:px-6 border-b border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                            Booking Summary
                        </h3>
                    </div>
                    <div className="px-4 py-5 sm:p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 h-24 w-24 rounded-lg overflow-hidden">
                                <img
                                    className="h-24 w-24 object-cover"
                                    src={offering.image_url || 'https://via.placeholder.com/150'}
                                    alt={offering.title}
                                />
                            </div>
                            <div className="ml-6">
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white">{offering.title}</h4>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Photographer: {offering.photographer_name}</p>
                                <div className="mt-2 flex items-center text-sm text-gray-500 dark:text-gray-400">
                                    <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                    </svg>
                                    {new Date(date).toLocaleDateString()}
                                </div>
                                <div className="mt-1 flex items-center text-sm text-gray-500 dark:text-gray-400">
                                    <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {location}
                                </div>
                            </div>
                            <div className="ml-auto text-right">
                                <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">₹{offering.price}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg p-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">Payment Details</h3>
                    
                     <div className="text-sm text-gray-500 dark:text-gray-400">
                           Secure payment powered by Razorpay
                           </div>
                    <div className="mt-6 flex items-center justify-between">
                        <button
                            onClick={() => navigate(-1)}
                            className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handlePayment}
                            className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                            Pay ₹{offering.price}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
