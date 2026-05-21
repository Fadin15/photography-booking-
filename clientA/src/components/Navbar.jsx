import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const dashboardRoute = user.role ? `/${user.role}/dashboard` : null;
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const handleLogout = () => {
        setIsMenuOpen(false);
        setIsDropdownOpen(false);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const navLinkClass = ({ isActive }) => `nav-chip ${isActive ? 'nav-chip-active' : ''}`;
    const closeMenu = () => setIsMenuOpen(false);

    useEffect(() => {
        const handleOutsideClick = (e) => {
            if (!e.target.closest('.account-dropdown-container')) {
                setIsDropdownOpen(false);
            }
        };
        if (isDropdownOpen) {
            document.addEventListener('click', handleOutsideClick);
        }
        return () => {
            document.removeEventListener('click', handleOutsideClick);
        };
    }, [isDropdownOpen]);

    return (
        <nav className="site-nav">
            <div className="site-nav-inner">
                <div className="site-nav-bar">
                    <Link to="/" className="brand-lockup" onClick={closeMenu}>
                        <span className="brand-mark">
                            <img src={logo} alt="PhotographyBookings logo" />
                        </span>
                        <span>
                            <span className="brand-caption">Creative Studio</span>
                            <span className="brand-name">PhotographyBookings</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation Links */}
                    <div className="nav-link-row desktop-only">
                        <NavLink to="/" className={navLinkClass}>
                            ✨ Discover
                        </NavLink>
                        <NavLink to="/services" className={navLinkClass}>
                            📸 Services
                        </NavLink>
                        <a href="#site-footer" className="nav-chip">
                            ✉️ Contact
                        </a>
                    </div>

                    {/* Desktop Actions */}
                    <div className="nav-actions desktop-only">
                        {token ? (
                            <div className="account-dropdown-container">
                                <button 
                                    className={`account-dropdown-btn ${isDropdownOpen ? 'active' : ''}`}
                                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                    aria-label="Account Menu"
                                >
                                    <span className="account-btn-avatar">
                                        {user.username ? user.username[0].toUpperCase() : 'U'}
                                    </span>
                                    <div className="three-bar-icon">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </button>
                                
                                {isDropdownOpen && (
                                    <div className="account-dropdown-menu">
                                        <div className="dropdown-user-info">
                                            <span className="dropdown-username">{user.username || 'Account'}</span>
                                            <span className={`dropdown-role tone-${user.role}`}>{user.role || 'user'}</span>
                                        </div>
                                        <div className="dropdown-divider"></div>
                                        {dashboardRoute && (
                                            <Link to={dashboardRoute} className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                                                💼 {user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Workspace'} Dashboard
                                            </Link>
                                        )}
                                        <button onClick={handleLogout} className="dropdown-item dropdown-logout">
                                            🚪 Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link to="/login" className="ghost-button">
                                    Login 🔑
                                </Link>
                                <Link to="/signup" className="primary-button">
                                    Create Account ✨
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        className={`menu-toggle ${isMenuOpen ? 'menu-toggle-active' : ''}`}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle Navigation Menu"
                    >
                        <span className="hamburger-bar"></span>
                        <span className="hamburger-bar"></span>
                        <span className="hamburger-bar"></span>
                    </button>
                </div>
            </div>

            {/* Mobile Dropdown Menu Overlay */}
            <div className={`mobile-menu-overlay ${isMenuOpen ? 'mobile-menu-open' : ''}`}>
                <div className="mobile-menu-inner">
                    <div className="mobile-nav-links">
                        <NavLink to="/" className={navLinkClass} onClick={closeMenu}>
                            ✨ Discover
                        </NavLink>
                        <NavLink to="/services" className={navLinkClass} onClick={closeMenu}>
                            📸 Services
                        </NavLink>
                        {dashboardRoute && (
                            <NavLink to={dashboardRoute} className={navLinkClass} onClick={closeMenu}>
                                💼 Workspace
                            </NavLink>
                        )}
                        <a href="#site-footer" className="nav-chip" onClick={closeMenu}>
                            ✉️ Contact
                        </a>
                    </div>

                    <div className="mobile-nav-divider"></div>

                    <div className="mobile-nav-actions">
                        {token && user.role && (
                            <span className="role-chip">
                                <span className={`role-pill tone-${user.role}`}>{user.role}</span>
                                {user.username || 'Account'}
                            </span>
                        )}
                        {token ? (
                            <div className="mobile-action-buttons">
                                {dashboardRoute && (
                                    <Link to={dashboardRoute} className="ghost-button" onClick={closeMenu}>
                                        Open Dashboard 💼
                                    </Link>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="danger-button"
                                >
                                    Logout 🚪
                                </button>
                            </div>
                        ) : (
                            <div className="mobile-action-buttons">
                                <Link to="/login" className="ghost-button" onClick={closeMenu}>
                                    Login 🔑
                                </Link>
                                <Link to="/signup" className="primary-button" onClick={closeMenu}>
                                    Create Account ✨
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
