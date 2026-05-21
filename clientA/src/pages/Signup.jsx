import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const roleRoutes = {
    client: '/client/dashboard',
    photographer: '/photographer/dashboard',
};

const Signup = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        role: 'client',
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/register', formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            const role = res.data.user.role;
            navigate(roleRoutes[role] || '/');
        } catch (err) {
            setError(err.response?.data?.error || 'Signup failed');
        }
    };

    return (
        <div className="page-shell">
            <div className="page-inner auth-layout">
                <section className="surface-card auth-showcase stack-lg">
                    <span className="eyebrow">Create account</span>
                    <h1 className="display-title">
                        Build your place in the <span className="accent-text">creative booking platform</span>.
                    </h1>
                    <p className="muted-copy">
                        Join as a client to book faster or as a photographer to launch your services inside the same modern product shell.
                    </p>
                    <div className="showcase-feature-grid">
                        <div className="showcase-feature-card">
                            <div className="feature-icon">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M12 6v12m6-6H6" />
                                </svg>
                            </div>
                            <h3>Fast onboarding</h3>
                            <p className="muted-copy mt-3">Get into the platform quickly without bouncing between mismatched screens.</p>
                        </div>
                        <div className="showcase-feature-card">
                            <div className="feature-icon">
                                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3>Role-based access</h3>
                            <p className="muted-copy mt-3">Choose the experience that matches your workflow right from signup.</p>
                        </div>
                    </div>
                </section>

                <section className="surface-card auth-card">
                    <div className="stack-md">
                        <span className="eyebrow">New profile</span>
                        <h2 className="section-heading">Start your account</h2>
                        <p className="muted-copy">Every role shares the same clean interface from day one.</p>
                    </div>

                    {error && <div className="notice-error">{error}</div>}

                    <form className="field-stack" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="username" className="field-label">Username</label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                autoComplete="username"
                                required
                                className="input-field"
                                placeholder="Your display name"
                                value={formData.username}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="email-address" className="field-label">Email address</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="input-field"
                                placeholder="you@example.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="field-label">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                className="input-field"
                                placeholder="Create a strong password"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label htmlFor="role" className="field-label">Role</label>
                            <select
                                id="role"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                className="select-field"
                            >
                                <option value="client">Client</option>
                                <option value="photographer">Photographer</option>
                            </select>
                        </div>

                        <div className="button-row">
                            <button type="submit" className="primary-button w-full">Create Account</button>
                        </div>
                    </form>

                    <p className="muted-copy">
                        Already registered? <Link to="/login" className="accent-text">Sign in instead</Link>.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default Signup;
