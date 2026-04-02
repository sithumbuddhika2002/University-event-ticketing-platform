import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaSlidersH } from 'react-icons/fa';
import api from '../services/api';
import EventCard from '../components/EventCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('');

    const categories = ['All', 'Conferences', 'Workshops', 'Concerts', 'Sports', 'Exhibitions', 'Career Fairs', 'Other'];

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data } = await api.get('/events');
                setEvents(data);
                setFilteredEvents(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching events:', error);
                setLoading(false);
            }
        };
        fetchEvents();
    }, []);

    useEffect(() => {
        let result = events;

        if (searchTerm) {
            result = result.filter(evt =>
                evt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                evt.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (categoryFilter && categoryFilter !== 'All') {
            result = result.filter(evt => evt.category === categoryFilter);
        }

        setFilteredEvents(result);
    }, [searchTerm, categoryFilter, events]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
            {/* Page Header */}
            <div style={{ marginBottom: 'var(--space-10)' }}>
                <span className="section-label">Events</span>
                <h1 className="section-title">Explore Events</h1>
                <p className="section-subtitle">
                    Find the perfect events on campus that match your interests.
                </p>
            </div>

            {/* Filters Bar */}
            <div className="card" style={{
                padding: 'var(--space-4)',
                marginBottom: 'var(--space-10)',
                display: 'flex',
                gap: 'var(--space-3)',
                flexWrap: 'wrap',
                alignItems: 'center',
                boxShadow: 'var(--shadow-xs)',
                borderColor: 'var(--border-light)'
            }}>
                <div style={{ flexGrow: 1, position: 'relative', minWidth: '200px' }}>
                    <FaSearch style={{
                        position: 'absolute',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        left: 'var(--space-4)',
                        color: 'var(--text-tertiary)',
                        fontSize: '0.9rem'
                    }} />
                    <input
                        type="text"
                        placeholder="Search events..."
                        className="form-control"
                        style={{
                            paddingLeft: 'var(--space-10)',
                            border: 'none',
                            background: 'var(--bg-inset)',
                            borderRadius: 'var(--radius-md)'
                        }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-2)',
                    minWidth: '200px'
                }}>
                    <div style={{
                        background: 'var(--bg-inset)',
                        padding: 'var(--space-2)',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--text-tertiary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <FaSlidersH size={14} />
                    </div>
                    <select
                        className="form-control"
                        style={{
                            border: 'none',
                            background: 'var(--bg-inset)',
                            borderRadius: 'var(--radius-md)',
                            cursor: 'pointer',
                            flex: 1
                        }}
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                    >
                        {categories.map((cat, idx) => (
                            <option key={idx} value={cat}>
                                {cat === 'All' ? 'All Categories' : cat}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Results */}
            {loading ? (
                <div style={{ padding: 'var(--space-16) 0' }}>
                    <LoadingSpinner />
                </div>
            ) : filteredEvents.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">
                        <FaSearch />
                    </div>
                    <h3>No events found</h3>
                    <p>Try adjusting your search terms or filters.</p>
                </div>
            ) : (
                <>
                    <p style={{
                        color: 'var(--text-tertiary)',
                        fontSize: '0.85rem',
                        marginBottom: 'var(--space-6)',
                        fontWeight: '500'
                    }}>
                        Showing {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''}
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                        {filteredEvents.map((evt, idx) => (
                            <motion.div
                                key={evt._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.4, 0, 0.2, 1] }}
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

export default Events;
