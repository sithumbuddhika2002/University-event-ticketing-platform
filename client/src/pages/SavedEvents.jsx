import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBookmark } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import api from '../services/api';
import EventCard from '../components/EventCard';
import LoadingSpinner from '../components/LoadingSpinner';

const SavedEvents = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSavedEvents = async () => {
            try {
                const { data } = await api.get('/users/bookmarks');
                setEvents(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching saved events:', error);
                setLoading(false);
            }
        };

        fetchSavedEvents();
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-4)',
                marginBottom: 'var(--space-10)'
            }}>
                <div style={{
                    background: 'var(--bg-dark)',
                    color: 'var(--text-inverse)',
                    padding: 'var(--space-3)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex'
                }}>
                    <FaBookmark size={20} />
                </div>
                <div>
                    <span className="section-label" style={{ marginBottom: 'var(--space-1)' }}>Account</span>
                    <h1 className="section-title" style={{ marginBottom: 0 }}>Saved Events</h1>
                </div>
            </div>

            {loading ? (
                <LoadingSpinner />
            ) : events.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">
                        <FaBookmark />
                    </div>
                    <h3>No saved events</h3>
                    <p>You haven't bookmarked any events yet. Browse events and save your favorites!</p>
                    <Link
                        to="/events"
                        className="btn btn-primary"
                        style={{ marginTop: 'var(--space-6)' }}
                    >
                        Browse Events
                    </Link>
                </div>
            ) : (
                <>
                    <p style={{
                        color: 'var(--text-tertiary)',
                        fontSize: '0.85rem',
                        marginBottom: 'var(--space-6)',
                        fontWeight: '500'
                    }}>
                        {events.length} saved event{events.length !== 1 ? 's' : ''}
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                        {events.map((evt, idx) => (
                            <motion.div
                                key={evt._id}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.06, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                            >
                                <EventCard event={evt} />
                            </motion.div>
                        ))}
                    </div>
                </>
            )}
        </motion.div>
    );
};

export default SavedEvents;
