import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaMapMarkerAlt, FaTicketAlt, FaRegBookmark, FaBookmark, FaCalendarPlus } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const EventCard = ({ event }) => {
    const { user, updateSavedEvents } = useAuth();
    const [isLiking, setIsLiking] = useState(false);

    const isBookmarked = user?.savedEvents?.includes(event._id);

    const toggleBookmark = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!user) {
            toast.error('Please login to save events');
            return;
        }

        try {
            setIsLiking(true);
            const { data } = await api.post(`/users/bookmarks/${event._id}`);
            updateSavedEvents(data.savedEvents);
            toast.success(data.message);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to toggle bookmark');
        } finally {
            setIsLiking(false);
        }
    };

    const exportToCalendar = (e) => {
        e.preventDefault();
        e.stopPropagation();

        const formatICSDate = (dateString, timeString) => {
            const date = new Date(dateString);

            const timeMatch = timeString.match(/(\d+):(\d+)\s*(AM|PM)?/i);
            if (timeMatch) {
                let hours = parseInt(timeMatch[1], 10);
                const minutes = parseInt(timeMatch[2], 10);
                const ampm = timeMatch[3]?.toUpperCase();

                if (ampm === 'PM' && hours < 12) hours += 12;
                if (ampm === 'AM' && hours === 12) hours = 0;

                date.setHours(hours, minutes, 0);
            }

            const pad = (n) => (n < 10 ? '0' + n : n);
            return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}00Z`;
        };

        const startDate = formatICSDate(event.date, event.time);

        const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//UniTix//EN
BEGIN:VEVENT
UID:${event._id}@unitix.com
DTSTAMP:${formatICSDate(new Date(), "12:00 AM")}
DTSTART:${startDate}
SUMMARY:${event.title}
DESCRIPTION:${event.description.replace(/\n/g, '\\n')}
LOCATION:${event.venue}
END:VEVENT
END:VCALENDAR`;

        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blob);
        link.setAttribute('download', `${event.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.ics`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        toast.success('Downloaded Calendar Event');
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="card card-elevated"
            style={{
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                position: 'relative',
                cursor: 'default'
            }}
        >
            {/* Image */}
            <div style={{
                position: 'relative',
                height: '200px',
                overflow: 'hidden'
            }}>
                <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    src={event.image || 'https://via.placeholder.com/800x400?text=Event'}
                    alt={event.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />

                {/* Category Tag */}
                <span className="badge badge-primary" style={{
                    position: 'absolute',
                    top: 'var(--space-3)',
                    right: 'var(--space-3)',
                    boxShadow: 'var(--shadow-sm)',
                    fontSize: '0.72rem'
                }}>
                    {event.category}
                </span>

                {/* Action Buttons */}
                <div style={{
                    position: 'absolute',
                    top: 'var(--space-3)',
                    left: 'var(--space-3)',
                    display: 'flex',
                    gap: 'var(--space-2)'
                }}>
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={toggleBookmark}
                        disabled={isLiking}
                        style={{
                            background: 'var(--bg-surface)',
                            border: 'none',
                            borderRadius: 'var(--radius-full)',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: isLiking ? 'wait' : 'pointer',
                            color: isBookmarked ? 'var(--accent)' : 'var(--text-secondary)',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'var(--transition-fast)'
                        }}
                        title={isBookmarked ? "Remove Bookmark" : "Bookmark Event"}
                    >
                        {isBookmarked ? <FaBookmark size={14} /> : <FaRegBookmark size={14} />}
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={exportToCalendar}
                        style={{
                            background: 'var(--bg-surface)',
                            border: 'none',
                            borderRadius: 'var(--radius-full)',
                            width: '36px',
                            height: '36px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            color: 'var(--accent)',
                            boxShadow: 'var(--shadow-sm)',
                            transition: 'var(--transition-fast)'
                        }}
                        title="Add to Calendar"
                    >
                        <FaCalendarPlus size={14} />
                    </motion.button>
                </div>
            </div>

            {/* Content */}
            <div style={{
                padding: 'var(--space-5)',
                display: 'flex',
                flexDirection: 'column',
                flexGrow: 1
            }}>
                <h3 style={{
                    marginBottom: 'var(--space-3)',
                    fontSize: '1.1rem',
                    lineHeight: '1.35',
                    fontWeight: '700',
                    letterSpacing: '-0.01em'
                }}>
                    {event.title}
                </h3>

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-2)',
                    marginBottom: 'var(--space-4)',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                        <FaCalendarAlt style={{ color: 'var(--accent)', flexShrink: 0 }} size={13} />
                        <span>{new Date(event.date).toLocaleDateString()} · {event.time}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                        <FaMapMarkerAlt style={{ color: 'var(--accent)', flexShrink: 0 }} size={13} />
                        <span>{event.venue}</span>
                    </div>
                </div>

                <p style={{
                    color: 'var(--text-secondary)',
                    marginBottom: 'var(--space-5)',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    flexGrow: 1,
                    fontSize: '0.9rem',
                    lineHeight: '1.65'
                }}>
                    {event.description}
                </p>

                {/* Footer */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: 'auto',
                    borderTop: '1px solid var(--border-light)',
                    paddingTop: 'var(--space-4)'
                }}>
                    <span style={{
                        fontSize: '1.2rem',
                        fontWeight: '800',
                        color: 'var(--text-primary)',
                        letterSpacing: '-0.02em'
                    }}>
                        Rs. {event.price.toFixed(2)}
                    </span>
                    <Link
                        to={`/events/${event._id}`}
                        className="btn btn-primary btn-sm"
                        style={{
                            borderRadius: 'var(--radius-md)',
                            fontSize: '0.85rem',
                            gap: 'var(--space-1)'
                        }}
                    >
                        <FaTicketAlt size={12} />
                        {event.availableTickets > 0 ? 'Get Tickets' : 'Sold Out'}
                    </Link>
                </div>
            </div>
        </motion.div>
    );
};

export default EventCard;
