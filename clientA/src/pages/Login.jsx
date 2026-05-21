import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const roleRoutes = {
    client: '/client/dashboard',
    photographer: '/photographer/dashboard',
    admin: '/admin/dashboard',
};

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const location = useLocation();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            const role = res.data.user.role;
            navigate(location.state?.from?.pathname || roleRoutes[role] || '/');
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
        }
    };

    return (
        <div className="page-shell">
            <div className="page-inner auth-layout">
                <section className="surface-card auth-showcase stack-lg">
                    <span className="eyebrow">Sign in</span>
                    <h1 className="display-title">
                        Return to your <span className="accent-text">studio workspace</span>.
                    </h1>
                    <p className="muted-copy">
                        Clients, photographers, and admins all enter through one polished portal and then land inside role-specific spaces that share the same interface language.
                    </p>
                    <div className="split-metrics">
                        <div className="mini-panel">
                            <span className="mini-label">Client</span>
                            <div className="mini-value">Track bookings and payments</div>
                        </div>
                        <div className="mini-panel">
                            <span className="mini-label">Photographer</span>
                            <div className="mini-value">Manage services and requests</div>
                        </div>
                        <div className="mini-panel">
                            <span className="mini-label">Admin</span>
                            <div className="mini-value">Monitor users and platform health</div>
                        </div>
                        <div className="mini-panel">
                            <span className="mini-label">Design</span>
                            <div className="mini-value">Unified modern UI across all pages</div>
                        </div>
                    </div>
                </section>

                <section className="surface-card auth-card">
                    <div className="stack-md">
                        <span className="eyebrow">Account access</span>
                        <h2 className="section-heading">Sign in to continue</h2>
                        <p className="muted-copy">Use the same login route for client, photographer, or admin access.</p>
                    </div>

                    {error && <div className="notice-error">{error}</div>}

                    <form className="field-stack" onSubmit={handleSubmit}>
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
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="field-label">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                className="input-field"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div className="button-row">
                            <button type="submit" className="primary-button w-full">Sign In</button>
                        </div>
                    </form>

                    <p className="muted-copy">
                        Need an account? <Link to="/signup" className="accent-text">Create one here</Link>.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default Login;
