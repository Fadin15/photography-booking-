import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const BookingPage = () => {
    const { offeringId } = useParams();
    const navigate = useNavigate();
    const [offering, setOffering] = useState(null);
    const [date, setDate] = useState('');
    const [location, setLocation] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        // Fetch offering details (we might need a specific endpoint for single offering or filter from all)
        // For now, let's fetch all and find. Ideally backend should have getOfferingById
        const fetchOffering = async () => {
            try {
                const res = await api.get('/offerings');
                const found = res.data.find(o => o.id === parseInt(offeringId));
                if (found) setOffering(found);
                else setError('Offering not found');
            } catch (err) {
                console.error('Error fetching offering:', err);
            }
        };
        fetchOffering();
    }, [offeringId]);

    const handleBooking = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) {
            alert('Please sign in to book.');
            navigate('/login');
            return;
        }

        // Redirect to payment page with booking details
        // We can pass state to the payment page
        navigate('/payment', { state: { offering, date, location } });
    };

    if (!offering) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden md:flex">
                <div className="md:flex-shrink-0 md:w-1/2">
                    <img
                        className="h-48 w-full object-cover md:h-full"
                        src={offering.image_url || 'https://via.placeholder.com/600x800?text=Photography'}
                        alt={offering.title}
                    />
                </div>
                <div className="p-8 md:w-1/2 flex flex-col justify-center">
                    <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
                        Book Service
                    </div>
                    <h2 className="block mt-1 text-2xl leading-tight font-bold text-gray-900 dark:text-white">
                        {offering.title}
                    </h2>
                    <p className="mt-2 text-gray-500 dark:text-gray-400">
                        {offering.description}
                    </p>
                    <div className="mt-4 flex items-center">
                        <span className="text-gray-900 dark:text-white font-bold text-xl">₹{offering.price}</span>
                        <span className="ml-2 text-gray-500 dark:text-gray-400 text-sm">per session</span>
                    </div>
                    <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        Photographer: <span className="font-medium text-gray-900 dark:text-white">{offering.photographer_name}</span>
                    </div>

                    <form onSubmit={handleBooking} className="mt-8 space-y-6">
                        <div>
                            <label htmlFor="date" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Date
                            </label>
                            <div className="mt-1">
                                <input
                                    type="date"
                                    id="date"
                                    name="date"
                                    required
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="location" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Location
                            </label>
                            <div className="mt-1">
                                <input
                                    type="text"
                                    id="location"
                                    name="location"
                                    required
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    placeholder="e.g., Central Park, NY"
                                    className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4">
                            <button
                                type="button"
                                onClick={() => navigate(-1)}
                                className="text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                            >
                                Proceed to Payment
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
