import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer id="site-footer" className="site-footer">
            <div className="site-footer-inner">
                <div className="site-footer-card">
                    <div className="footer-grid">
                        <div className="stack-md">
                            <span className="eyebrow">PhotographyBookings</span>
                            <h3 className="section-heading">A seamless workflow for discovering, booking, and managing creative shoots.</h3>
                            <p className="muted-copy">
                                From discovery to secure checkout, every page now lives inside one modern studio system.
                            </p>
                        </div>
                        <div className="footer-links">
                            <span className="mini-label">Explore</span>
                            <Link to="/" className="footer-link">Home</Link>
                            <Link to="/signup" className="footer-link">Start Booking</Link>
                            <Link to="/login" className="footer-link">Sign In</Link>
                        </div>
                        <div className="stack-md">
                            <span className="mini-label">Follow the glow</span>
                            <div className="social-row">
                                <a href="#" className="social-bubble" aria-label="Instagram">
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465C9.673 2.013 10.03 2 12.48 2h.165zm-1.8 1.8c-2.42 0-2.72.01-3.72.055-.98.044-1.51.206-1.86.344-.46.18-.79.397-1.135.742-.345.345-.56.675-.742 1.135-.138.35-.3.88-.344 1.86-.045 1.002-.055 1.3-.055 3.72v.166c0 2.42.01 2.72.055 3.72.044.98.206 1.51.344 1.86.18.46.397.79.742 1.135.345.345.675.56 1.135.742.35.138.88.3 1.86.344 1.002.045 1.3.055 3.72.055h.166c2.42 0 2.72-.01 3.72-.055.98-.044 1.51-.206 1.86-.344.46-.18.79-.397 1.135-.742.345-.345.56-.675.742-1.135.138-.35.3-.88.344-1.86.045-1.002.055-1.3.055-3.72v-.166c0-2.42-.01-2.72-.055-3.72-.044-.98-.206-1.51-.344-1.86-.18-.46-.397-.79-.742-1.135-.345-.345-.675-.56-1.135-.742-.35-.138-.88-.3-1.86-.344-1.002-.045-1.3-.055-3.72-.055h-.166zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 1.8a4.362 4.362 0 110 8.724 4.362 4.362 0 010-8.724zm5.34-1.605a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                                    </svg>
                                </a>
                                <a href="#" className="social-bubble" aria-label="X">
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M18.244 2H21l-6.518 7.45L22.145 22H16.1l-4.734-6.192L5.95 22H3.19l6.973-7.97L1.855 2H8.05l4.279 5.635L18.244 2Zm-.97 18.338h1.526L7.221 3.575H5.584l11.69 16.763Z" />
                                    </svg>
                                </a>
                                <a href="#" className="social-bubble" aria-label="Dribbble">
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M12 2a10 10 0 100 20 10 10 0 000-20Zm6.93 4.38a8.035 8.035 0 011.02 4.01 20.41 20.41 0 00-5.48-.15 28.9 28.9 0 00-1.34-2.62 13.79 13.79 0 005.8-1.24ZM12 4a7.98 7.98 0 014.68 1.5 11.8 11.8 0 01-4.44.95A41.9 41.9 0 009.98 4.2c.65-.13 1.32-.2 2.02-.2ZM7.8 4.95a27.7 27.7 0 012.24 2.38A33.58 33.58 0 014.24 8.3 8.03 8.03 0 017.8 4.95Zm-4 5.32c.16.01 2.8.06 6.95-.77.36.49.7.99 1 1.51-.19.06-.39.11-.58.17-4.15 1.27-6.36 4.74-6.55 5.05a8.02 8.02 0 01-.82-5.96Zm2.22 7.46c.14-.24 1.84-3.15 5.82-4.51.14-.05.28-.09.42-.13a24.8 24.8 0 011.44 6.12 8.03 8.03 0 01-7.68-1.48Zm9.62 1.22a26.67 26.67 0 00-1.3-5.63c.13-.02.27-.04.4-.05a17.2 17.2 0 014.96.28 8.04 8.04 0 01-4.06 5.4Z" />
                                    </svg>
                                </a>
                            </div>
                            <p className="muted-copy text-sm">
                                &copy; {new Date().getFullYear()} PhotographyBookings. All rights reserved.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
