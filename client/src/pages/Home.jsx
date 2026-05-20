import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import heroImage from '../assets/hero.png';

const Home = () => {
    const [offerings, setOfferings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOfferings = async () => {
            try {
                const res = await api.get('/offerings');
                setOfferings(res.data);
            } catch (err) {
                console.error('Error fetching offerings:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchOfferings();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Hero Section */}
            <div className="relative bg-gray-900 overflow-hidden">
                <div className="absolute inset-0">
                    <img
                        className="w-full h-full object-cover opacity-60"
                        src={heroImage}
                        alt="Photography Hero"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/40 to-transparent"></div>
                </div>
                <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Capture Your <span className="text-indigo-400">Perfect Moment</span>
                    </h1>
                    <p className="mt-6 text-xl text-gray-300 max-w-3xl">
                        Connect with top-tier photographers for weddings, portraits, events, and more.
                        Book your session today and create memories that last a lifetime.
                    </p>
                    <div className="mt-10 max-w-sm sm:flex sm:max-w-none">
                        <div className="space-y-4 sm:space-y-0 sm:mx-auto sm:inline-grid sm:grid-cols-2 sm:gap-5">
                            <a href="#services" className="flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-indigo-700 bg-white hover:bg-gray-50 sm:px-8">
                                Explore Services
                            </a>
                            <Link to="/signup" className="flex items-center justify-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 sm:px-8">
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-12 bg-white dark:bg-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Why Choose Us</h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                            Professional Photography Made Easy
                        </p>
                    </div>

                    <div className="mt-10">
                        <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
                            {[
                                { title: 'Verified Photographers', desc: 'Every photographer is vetted for quality and professionalism.' },
                                { title: 'Secure Booking', desc: 'Safe and secure payment processing for your peace of mind.' },
                                { title: 'Instant Confirmation', desc: 'Get immediate confirmation for your booking requests.' },
                            ].map((feature) => (
                                <div key={feature.title} className="relative">
                                    <dt>
                                        <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                                            {/* Icon placeholder */}
                                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <p className="ml-16 text-lg leading-6 font-medium text-gray-900 dark:text-white">{feature.title}</p>
                                    </dt>
                                    <dd className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                                        {feature.desc}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>

            {/* Offerings Section */}
            <div id="services" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8">Available Photography Services</h2>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                ) : offerings.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-lg">No services available at the moment. Please check back later.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {offerings.map((offering) => (
                            <div key={offering.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                                <div className="h-48 w-full relative">
                                    <img
                                        src={offering.image_url || 'https://via.placeholder.com/400x300?text=No+Image'}
                                        alt={offering.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-0 right-0 bg-indigo-600 text-white px-3 py-1 m-2 rounded-md text-sm font-bold">
                                        ₹{offering.price}
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{offering.title}</h3>
                                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 flex-1 line-clamp-3">
                                        {offering.description}
                                    </p>
                                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                                        <span className="text-sm text-gray-500 dark:text-gray-400">
                                            By <span className="font-medium text-gray-900 dark:text-white">{offering.photographer_name}</span>
                                        </span>
                                        <Link
                                            to={`/booking/${offering.id}`}
                                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                                        >
                                            Book Now
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
