import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCalendarAlt, FaUsers, FaShieldAlt, FaBolt } from 'react-icons/fa';
import api from '../services/api';
import EventCard from '../components/EventCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data } = await api.get('/events');
                setEvents(data.slice(0, 3));
                setLoading(false);
            } catch (error) {
                console.error('Error fetching events:', error);
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const categories = [
        { name: 'Conferences', icon: <FaUsers size={20} /> },
        { name: 'Workshops', icon: <FaBolt size={20} /> },
        { name: 'Concerts', icon: <FaCalendarAlt size={20} /> },
        { name: 'Sports', icon: <FaShieldAlt size={20} /> },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08, delayChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] } }
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Hero Section */}
            <motion.section
                variants={itemVariants}
                style={{
                    background: 'var(--bg-dark)',
                    color: 'var(--text-inverse)',
                    padding: 'clamp(3rem, 8vw, 6rem) clamp(1.5rem, 4vw, 3rem)',
                    borderRadius: 'var(--radius-xl)',
                    textAlign: 'center',
                    marginBottom: 'var(--space-16)',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-xl)'
                }}
            >
                {/* Subtle dot pattern overlay */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                    pointerEvents: 'none'
                }} />

                <motion.span
                    variants={itemVariants}
                    className="badge"
                    style={{
                        background: 'rgba(255,255,255,0.1)',
                        color: 'rgba(255,255,255,0.8)',
                        marginBottom: 'var(--space-6)',
                        fontSize: '0.78rem',
                        padding: '0.4rem 1rem',
                        display: 'inline-flex'
                    }}
                >
                    ✦ University Event Ticketing Platform
                </motion.span>

                <motion.h1
                    variants={itemVariants}
                    style={{
                        color: 'var(--text-inverse)',
                        fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                        marginBottom: 'var(--space-4)',
                        fontWeight: '900',
                        letterSpacing: '-0.035em',
                        lineHeight: '1.15',
                        maxWidth: '700px',
                        margin: '0 auto var(--space-4)'
                    }}
                >
                    Discover & Book Campus Events
                </motion.h1>

                <motion.p
                    variants={itemVariants}
                    style={{
                        fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                        maxWidth: '550px',
                        margin: '0 auto var(--space-10)',
                        color: 'rgba(255, 255, 255, 0.55)',
                        lineHeight: '1.7'
                    }}
                >
                    Your premium portal to conferences, workshops, concerts, and more happening on campus.
                </motion.p>

                <motion.div
                    variants={itemVariants}
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        gap: 'var(--space-3)',
                        flexWrap: 'wrap'
                    }}
                >
                    <Link to="/events" className="btn btn-lg" style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-primary)',
                        fontWeight: '700'
                    }}>
                        Browse Events <FaArrowRight size={14} />
                    </Link>
                    <Link to="/register" className="btn btn-lg" style={{
                        backgroundColor: 'transparent',
                        color: 'var(--text-inverse)',
                        border: '1.5px solid rgba(255,255,255,0.2)',
                        fontWeight: '600'
                    }}>
                        Join Now
                    </Link>
                </motion.div>
            </motion.section>

            {/* Categories */}
            <motion.section variants={itemVariants} style={{ marginBottom: 'var(--space-16)' }}>
                <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
                    <span className="section-label">Explore</span>
                    <h2 className="section-title" style={{ margin: '0 auto' }}>Browse by Category</h2>
                </div>

                <div className="grid grid-cols-4 gap-4">
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.08, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                            whileHover={{ y: -4, boxShadow: 'var(--shadow-md)' }}
                            className="card"
                            style={{
                                padding: 'var(--space-8) var(--space-6)',
                                textAlign: 'center',
                                cursor: 'pointer',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 'var(--space-3)'
                            }}
                        >
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: 'var(--radius-md)',
                                background: 'var(--accent-soft)',
                                color: 'var(--accent)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                                {cat.icon}
                            </div>
                            <span style={{
                                fontWeight: '600',
                                fontSize: '0.95rem',
                                color: 'var(--text-primary)'
                            }}>
                                {cat.name}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* Trending Events */}
            <motion.section variants={itemVariants} style={{ marginBottom: 'var(--space-16)' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    marginBottom: 'var(--space-8)',
                    flexWrap: 'wrap',
                    gap: 'var(--space-4)'
                }}>
                    <div>
                        <span className="section-label">Featured</span>
                        <h2 className="section-title" style={{ marginBottom: 0 }}>Trending Events</h2>
                    </div>
                    <Link to="/events" style={{
                        color: 'var(--accent)',
                        fontWeight: '600',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-2)',
                        fontSize: '0.95rem'
                    }}>
                        View All <FaArrowRight size={12} />
                    </Link>
                </div>

                {loading ? (
                    <LoadingSpinner />
                ) : events.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <FaCalendarAlt />
                        </div>
                        <h3>No upcoming events</h3>
                        <p>Check back soon for new events on campus.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-4">
                        {events.map((evt, idx) => (
                            <motion.div
                                key={evt._id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                            >
                                <EventCard event={evt} />
                            </motion.div>
                        ))}
                    </div>
                )}
            </motion.section>
        </motion.div>
    );
};

export default Home;
