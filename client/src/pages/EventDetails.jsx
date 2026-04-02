import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt, FaTicketAlt, FaInfoCircle, FaArrowLeft } from 'react-icons/fa';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const { data } = await api.get(`/events/${id}`);
                setEvent(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching event details:', error);
                toast.error('Failed to load event details');
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    if (loading) return <div style={{ padding: 'var(--space-16) 0' }}><LoadingSpinner /></div>;
    if (!event) return (
        <div className="empty-state">
            <h3>Event not found</h3>
            <p>The event you're looking for doesn't exist or has been removed.</p>
        </div>
    );

    const handleGetTickets = () => {
        if (!user) {
            toast.error('Please login to purchase tickets');
            navigate('/login');
        } else {
            navigate(`/checkout/${event._id}`);
        }
    };

    const detailItems = [
        {
            icon: <FaCalendarAlt size={18} />,
            label: 'Date',
            value: new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
        },
        {
            icon: <FaClock size={18} />,
            label: 'Time',
            value: event.time
        },
        {
            icon: <FaMapMarkerAlt size={18} />,
            label: 'Location',
            value: event.venue
        },
        {
            icon: <FaTicketAlt size={18} />,
            label: 'Tickets',
            value: `${event.availableTickets} remaining · Rs. ${event.price.toFixed(2)} each`
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="btn btn-ghost"
                    style={{
                        marginBottom: 'var(--space-6)',
                        color: 'var(--text-secondary)',
                        padding: 'var(--space-2) var(--space-3)',
                        gap: 'var(--space-2)',
                        fontSize: '0.9rem'
                    }}
                >
                    <FaArrowLeft size={13} /> Back
                </button>

                {/* Hero Image */}
                <div className="card" style={{
                    height: 'clamp(250px, 40vw, 420px)',
                    width: '100%',
                    overflow: 'hidden',
                    marginBottom: 'var(--space-8)',
                    boxShadow: 'var(--shadow-sm)'
                }}>
                    <img
                        src={event.image || 'https://via.placeholder.com/1200x600?text=Event'}
                        alt={event.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                </div>

                {/* Title Area */}
                <div style={{
                    marginBottom: 'var(--space-8)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-3)'
                }}>
                    <span className="badge badge-accent" style={{ alignSelf: 'flex-start' }}>
                        {event.category}
                    </span>
                    <h1 style={{
                        fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
                        fontWeight: '800',
                        lineHeight: '1.2',
                        letterSpacing: '-0.03em',
                        color: 'var(--text-primary)',
                        margin: 0
                    }}>
                        {event.title}
                    </h1>
                </div>

                {/* Content Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 380px',
                    gap: 'var(--space-8)',
                    alignItems: 'flex-start'
                }}>
                    {/* Description */}
                    <div className="card card-elevated" style={{
                        padding: 'var(--space-8)'
                    }}>
                        <h2 style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-3)',
                            marginBottom: 'var(--space-6)',
                            fontSize: '1.35rem'
                        }}>
                            <div style={{
                                background: 'var(--bg-inset)',
                                padding: 'var(--space-2)',
                                borderRadius: 'var(--radius-sm)',
                                display: 'flex',
                                color: 'var(--text-secondary)'
                            }}>
                                <FaInfoCircle size={18} />
                            </div>
                            About This Event
                        </h2>
                        <p style={{
                            whiteSpace: 'pre-line',
                            color: 'var(--text-secondary)',
                            fontSize: '1rem',
                            lineHeight: '1.85'
                        }}>
                            {event.description}
                        </p>
                    </div>

                    {/* Sidebar */}
                    <div className="card card-elevated" style={{
                        padding: 'var(--space-6)',
                        position: 'sticky',
                        top: 'calc(var(--nav-height) + var(--space-6))'
                    }}>
                        <h3 style={{
                            marginBottom: 'var(--space-6)',
                            fontSize: '1.15rem',
                            paddingBottom: 'var(--space-4)',
                            borderBottom: '1px solid var(--border-light)'
                        }}>
                            Event Details
                        </h3>

                        <ul style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-5)',
                            marginBottom: 'var(--space-8)'
                        }}>
                            {detailItems.map((item, idx) => (
                                <li key={idx} style={{
                                    display: 'flex',
                                    gap: 'var(--space-4)',
                                    alignItems: 'flex-start'
                                }}>
                                    <div style={{
                                        background: 'var(--accent-soft)',
                                        padding: 'var(--space-3)',
                                        borderRadius: 'var(--radius-md)',
                                        color: 'var(--accent)',
                                        display: 'flex',
                                        flexShrink: 0
                                    }}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <div style={{
                                            fontWeight: '600',
                                            color: 'var(--text-primary)',
                                            fontSize: '0.85rem',
                                            marginBottom: 'var(--space-1)'
                                        }}>
                                            {item.label}
                                        </div>
                                        <div style={{
                                            color: 'var(--text-secondary)',
                                            fontSize: '0.9rem',
                                            lineHeight: '1.5'
                                        }}>
                                            {item.value}
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <button
                            className="btn btn-primary btn-lg"
                            style={{
                                width: '100%',
                                borderRadius: 'var(--radius-md)',
                                fontWeight: '700',
                                gap: 'var(--space-2)'
                            }}
                            onClick={handleGetTickets}
                            disabled={event.availableTickets <= 0}
                        >
                            <FaTicketAlt size={16} />
                            {event.availableTickets > 0 ? `Buy Ticket · Rs. ${event.price.toFixed(2)}` : 'Sold Out'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Responsive override for mobile */}
            <style>{`
                @media (max-width: 768px) {
                    div[style*="grid-template-columns: 1fr 380px"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </motion.div>
    );
};

export default EventDetails;
