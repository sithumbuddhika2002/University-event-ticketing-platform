import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaTicketAlt, FaBars, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);

    // Close menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    // Handle scroll effect for glassmorphism
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Events', path: '/events' },
    ];

    if (user) {
        navLinks.push({ name: 'Saved Events', path: '/saved-events' });
        navLinks.push({ name: 'My Tickets', path: '/my-tickets' });
        if (user.role === 'admin') {
            navLinks.push({ name: 'Admin', path: '/admin' });
        }
    }

    return (
        <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <FaTicketAlt style={{ color: 'var(--accent)' }} /> UniTix
                </Link>

                <div className="menu-icon" onClick={toggleMenu}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </div>

                {/* Desktop Nav */}
                <nav className="nav-menu desktop-nav">
                    <ul className="nav-links">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <Link to={link.path}>{link.name}</Link>
                            </li>
                        ))}

                        {user ? (
                            <li>
                                <button className="btn btn-outline" onClick={logout}>
                                    Logout
                                </button>
                            </li>
                        ) : (
                            <li className="auth-buttons">
                                <Link to="/login" className="btn btn-outline">Login</Link>
                                <Link to="/register" className="btn btn-primary">Register</Link>
                            </li>
                        )}
                    </ul>
                </nav>

                {/* Mobile Nav */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.nav
                            className="mobile-nav"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            style={{ overflow: 'hidden' }}
                        >
                            <ul className="nav-links-mobile">
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <Link to={link.path} onClick={toggleMenu}>{link.name}</Link>
                                    </li>
                                ))}
                                {user ? (
                                    <li>
                                        <button className="btn btn-outline" onClick={() => { logout(); toggleMenu(); }}>
                                            Logout
                                        </button>
                                    </li>
                                ) : (
                                    <li className="auth-buttons-mobile">
                                        <Link to="/login" className="btn btn-outline" onClick={toggleMenu}>Login</Link>
                                        <Link to="/register" className="btn btn-primary" onClick={toggleMenu}>Register</Link>
                                    </li>
                                )}
                            </ul>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
};

export default Navbar;
