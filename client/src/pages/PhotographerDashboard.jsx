import { useState, useEffect } from 'react';
import api from '../utils/api';

const PhotographerDashboard = () => {
    const [offerings, setOfferings] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newOffering, setNewOffering] = useState({
        title: '',
        description: '',
        price: '',
        image_url: '',
    });

    useEffect(() => {
        fetchOfferings();
        fetchBookings();
    }, []);

    const fetchOfferings = async () => {
        try {
            const res = await api.get('/offerings/my');
            setOfferings(res.data);
        } catch (err) {
            console.error('Error fetching offerings:', err);
        }
    };

    const fetchBookings = async () => {
        try {
            const res = await api.get('/bookings');
            setBookings(res.data);
        } catch (err) {
            console.error('Error fetching bookings:', err);
        }
    };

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

    const handleDeleteOffering = async (id) => {
        if (!window.confirm('Are you sure?')) return;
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


    const getStatusColor = (status) => {
        switch (status) {
            case 'accepted': return 'bg-green-100 text-green-800';
            case 'pending': return 'bg-yellow-100 text-yellow-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            case 'cancelled': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto space-y-12">

                {/* Header Section */}
                <div className="md:flex md:items-center md:justify-between">
                    <div className="flex-1 min-w-0">
                        <h2 className="text-2xl font-bold leading-7 text-gray-900 dark:text-white sm:text-3xl sm:truncate">
                            Photographer Dashboard
                        </h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Manage your offerings and incoming booking requests.
                        </p>
                    </div>
                    <div className="mt-4 flex md:mt-0 md:ml-4">
                        <button
                            onClick={() => setShowAddForm(!showAddForm)}
                            type="button"
                            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            {showAddForm ? 'Cancel' : 'Add New Offering'}
                        </button>
                    </div>
                </div>

                {/* Add Offering Form (Conditional) */}
                {showAddForm && (
                    <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                        <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">Add New Offering</h3>
                        <form onSubmit={handleAddOffering} className="space-y-6">
                            <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                                <div className="sm:col-span-4">
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="title"
                                            id="title"
                                            value={newOffering.title}
                                            onChange={(e) => setNewOffering({ ...newOffering, title: e.target.value })}
                                            required
                                            className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2">
                                    <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price</label>
                                    <div className="mt-1 relative rounded-md shadow-sm">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <span className="text-gray-500 sm:text-sm">₹</span>
                                        </div>
                                        <input
                                            type="number"
                                            name="price"
                                            id="price"
                                            value={newOffering.price}
                                            onChange={(e) => setNewOffering({ ...newOffering, price: e.target.value })}
                                            required
                                            className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-6">
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                                    <div className="mt-1">
                                        <textarea
                                            id="description"
                                            name="description"
                                            rows={3}
                                            value={newOffering.description}
                                            onChange={(e) => setNewOffering({ ...newOffering, description: e.target.value })}
                                            className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-6">
                                    <label htmlFor="image_url" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Image URL</label>
                                    <div className="mt-1">
                                        <input
                                            type="text"
                                            name="image_url"
                                            id="image_url"
                                            value={newOffering.image_url}
                                            onChange={(e) => setNewOffering({ ...newOffering, image_url: e.target.value })}
                                            className="shadow-sm focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-md p-2 border"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                >
                                    Save Offering
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Offerings Section */}
                <section>
                    <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">My Offerings</h3>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {offerings.map((offering) => (
                            <div key={offering.id} className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg flex flex-col">
                                <div className="relative h-48">
                                    <img
                                        className="w-full h-full object-cover"
                                        src={offering.image_url || 'https://via.placeholder.com/400x300?text=No+Image'}
                                        alt={offering.title}
                                    />
                                </div>
                                <div className="px-4 py-5 sm:p-6 flex-1 flex flex-col">
                                    <h4 className="text-lg font-bold text-gray-900 dark:text-white truncate">{offering.title}</h4>
                                    <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 flex-1">{offering.description}</p>
                                    <div className="mt-4 flex items-center justify-between">
                                        <span className="text-lg font-semibold text-indigo-600 dark:text-indigo-400">₹{offering.price}</span>
                                        <button
                                            onClick={() => handleDeleteOffering(offering.id)}
                                            className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {offerings.length === 0 && (
                        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow border border-dashed border-gray-300 dark:border-gray-700">
                            <p className="text-sm text-gray-500 dark:text-gray-400">You haven't added any offerings yet.</p>
                        </div>
                    )}
                </section>

                {/* Bookings Section */}
                <section>
                    <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">Booking Requests</h3>
                    {bookings.length === 0 ? (
                        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow">
                            <p className="text-sm text-gray-500 dark:text-gray-400">No booking requests yet.</p>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-gray-800 shadow overflow-hidden sm:rounded-md">
                            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                                {bookings.map((booking) => (
                                    <li key={booking.id}>
                                        <div className="px-4 py-4 sm:px-6">
                                            <div className="flex items-center justify-between">
                                                <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 truncate">
                                                    {booking.offering_title}
                                                </p>
                                                <div className="ml-2 flex-shrink-0 flex">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(booking.status)}`}>
                                                        {booking.status}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="mt-2 sm:flex sm:justify-between">
                                                <div className="sm:flex">
                                                    <p className="flex items-center text-sm text-gray-500 dark:text-gray-400 mr-6">
                                                        <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                        </svg>
                                                        {booking.client_name}
                                                    </p>
                                                    <p className="mt-2 flex items-center text-sm text-gray-500 dark:text-gray-400 sm:mt-0 sm:ml-6">
                                                        <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                        </svg>
                                                        {booking.location}
                                                    </p>
                                                    <p className="mt-2 flex items-center text-sm text-gray-500 dark:text-gray-400 sm:mt-0 sm:ml-6">
                                                        <svg className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                        {new Date(booking.date).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                {booking.status === 'pending' && (
                                                    <div className="mt-2 flex items-center text-sm sm:mt-0">
                                                        <button
                                                            onClick={() => handleBookingStatus(booking.id, 'accepted')}
                                                            className="mr-2 inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                                                        >
                                                            Accept
                                                        </button>
                                                        <button
                                                            onClick={() => handleBookingStatus(booking.id, 'rejected')}
                                                            className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                                                        >
                                                            Reject
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default PhotographerDashboard;
