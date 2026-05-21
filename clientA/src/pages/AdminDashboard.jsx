import { useState, useEffect } from 'react';
import api from '../utils/api';
import PageIntro from '../components/PageIntro';
import StatCard from '../components/StatCard';
import EmptyState from '../components/EmptyState';

const getRoleTone = (role) => {
    switch (role) {
        case 'admin':
            return 'tone-admin';
        case 'photographer':
            return 'tone-photographer';
        case 'client':
            return 'tone-client';
        default:
            return 'tone-cancelled';
    }
};

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const currentUser = JSON.parse(localStorage.getItem('user') || '{}');

    async function fetchUsers() {
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data);
        } catch (err) {
            console.error('Error fetching users:', err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDeleteUser = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await api.delete(`/admin/users/${id}`);
            fetchUsers();
        } catch (err) {
            console.error('Error deleting user:', err);
        }
    };

    const admins = users.filter((user) => user.role === 'admin').length;
    const photographers = users.filter((user) => user.role === 'photographer').length;
    const clients = users.filter((user) => user.role === 'client').length;

    return (
        <div className="page-shell">
            <div className="page-inner page-stack">
                <PageIntro
                    eyebrow="Admin workspace"
                    title={`Platform overview for ${currentUser.username || 'admin'}`}
                    subtitle="Review users, monitor role distribution, and keep the marketplace healthy from one consistent command surface."
                />

                <div className="stats-grid">
                    <StatCard label="Total Users" value={users.length} hint="Everyone currently registered on the platform." />
                    <StatCard label="Photographers" value={photographers} hint="Creators publishing and managing offerings." />
                    <StatCard label="Clients + Admins" value={`${clients} / ${admins}`} hint="Marketplace demand and platform control." />
                </div>

                <section className="surface-card section-panel">
                    <div className="section-heading-row">
                        <div className="stack-md">
                            <span className="eyebrow">User directory</span>
                            <h2 className="section-heading">All registered accounts</h2>
                        </div>
                        <p className="muted-copy section-caption">
                            The table now uses the same glassy card language and bright accent colors as the rest of the app.
                        </p>
                    </div>

                    {loading ? (
                        <div className="spinner-shell">
                            <div className="spinner-dot"></div>
                        </div>
                    ) : users.length === 0 ? (
                        <EmptyState
                            title="No users found"
                            description="Accounts will appear here as soon as new users register on the platform."
                        />
                    ) : (
                        <div className="surface-card table-shell">
                            <table className="data-table">
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>User</th>
                                        <th>Role</th>
                                        <th>Created</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <tr key={user.id}>
                                            <td>#{user.id}</td>
                                            <td>
                                                <div className="user-chip">
                                                    <span className="user-orb">{user.username.charAt(0).toUpperCase()}</span>
                                                    <div className="stack-md gap-1">
                                                        <strong>{user.username}</strong>
                                                        <span className="muted-copy text-sm">{user.email}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <span className={`role-pill ${getRoleTone(user.role)}`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td>{user.created_at ? new Date(user.created_at).toLocaleDateString('en-IN') : 'N/A'}</td>
                                            <td>
                                                {user.role !== 'admin' ? (
                                                    <button
                                                        onClick={() => handleDeleteUser(user.id)}
                                                        className="danger-button"
                                                    >
                                                        Delete
                                                    </button>
                                                ) : (
                                                    <span className="muted-copy text-sm">Protected</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        </div>
    );
};

export default AdminDashboard;
