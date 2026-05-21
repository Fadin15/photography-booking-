import { Navigate, useLocation } from 'react-router-dom';

const roleHome = {
    client: '/client/dashboard',
    photographer: '/photographer/dashboard',
    admin: '/admin/dashboard',
};

const getStoredUser = () => {
    try {
        return JSON.parse(localStorage.getItem('user') || 'null');
    } catch {
        return null;
    }
};

const ProtectedRoute = ({ allowedRoles, children }) => {
    const location = useLocation();
    const token = localStorage.getItem('token');
    const user = getStoredUser();

    if (!token || !user?.role) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return <Navigate to="/login" replace state={{ from: location }} />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to={roleHome[user.role] || '/'} replace />;
    }

    return children;
};

export default ProtectedRoute;
