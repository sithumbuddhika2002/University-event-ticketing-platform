import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { FaLock, FaEnvelope, FaCalendarAlt, FaArrowLeft, FaShieldAlt } from 'react-icons/fa';

const Checkout = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const { data } = await api.get(`/events/${id}`);
                setEvent(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching event for checkout:', error);
                toast.error('Failed to load checkout details');
                navigate('/events');
            }
        };
        fetchEvent();
    }, [id, navigate]);

    const handlePurchase = async () => {
        if (quantity > event.availableTickets) {
            return toast.error(`Only ${event.availableTickets} tickets available.`);
        }

        setIsProcessing(true);

        setTimeout(async () => {
            try {
                await api.post('/tickets/purchase', { eventId: event._id, quantity });
                toast.success('Ticket purchased successfully! Check your email.');
                navigate('/my-tickets');
            } catch (error) {
                toast.error(error.response?.data?.message || 'Purchase failed');
                setIsProcessing(false);
            }
        }, 1500);
    };

    if (loading) return <div style={{ padding: 'var(--space-16) 0' }}><LoadingSpinner /></div>;
    if (!event) return (
        <div className="empty-state">
            <h3>Error loading checkout</h3>
            <p>Please try again later.</p>
        </div>
    );

    const totalAmount = event.price * quantity;

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
            {/* Back */}
            <Link
                to={`/events/${id}`}
                className="btn btn-ghost"
                style={{
                    marginBottom: 'var(--space-6)',
                    color: 'var(--text-secondary)',
                    padding: 'var(--space-2) var(--space-3)',
                    gap: 'var(--space-2)',
                    fontSize: '0.9rem'
                }}
            >
                <FaArrowLeft size={13} /> Back to Event
            </Link>

            {/* Header */}
            <div style={{ marginBottom: 'var(--space-8)' }}>
                <span className="section-label">Checkout</span>
                <h1 className="section-title">Secure Checkout</h1>
                <p className="section-subtitle">Complete your registration for {event.title}</p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'var(--space-8)',
                alignItems: 'flex-start'
            }}>
                {/* Order Summary */}
                <div className="card card-elevated" style={{ padding: 'var(--space-8)' }}>
                    <h2 style={{
                        marginBottom: 'var(--space-6)',
                        fontSize: '1.2rem',
                        paddingBottom: 'var(--space-4)',
                        borderBottom: '1px solid var(--border-light)'
                    }}>
                        Order Summary
                    </h2>

                    {/* Event Preview */}
                    <div style={{
                        display: 'flex',
                        gap: 'var(--space-4)',
                        marginBottom: 'var(--space-6)',
                        paddingBottom: 'var(--space-6)',
                        borderBottom: '1px solid var(--border-light)'
                    }}>
                        <img
                            src={event.image || 'https://via.placeholder.com/300x200?text=Event'}
                            alt={event.title}
                            style={{
                                width: '100px',
                                height: '75px',
                                objectFit: 'cover',
                                borderRadius: 'var(--radius-md)'
                            }}
                        />
                        <div>
                            <h3 style={{
                                margin: 0,
                                fontSize: '1.05rem',
                                marginBottom: 'var(--space-2)',
                                lineHeight: '1.3'
                            }}>
                                {event.title}
                            </h3>
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-2)',
                                color: 'var(--text-secondary)',
                                fontSize: '0.85rem'
                            }}>
                                <FaCalendarAlt size={12} />
                                {new Date(event.date).toLocaleDateString()}
                            </div>
                        </div>
                    </div>

                    {/* Line Items */}
                    <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'var(--space-4)'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <span style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>
                                Price per Ticket
                            </span>
                            <span style={{ fontWeight: '600' }}>Rs. {event.price.toFixed(2)}</span>
                        </div>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <span style={{ fontWeight: '500', color: 'var(--text-secondary)' }}>
                                Quantity
                            </span>
                            <select
                                className="form-control"
                                style={{
                                    width: '100px',
                                    padding: 'var(--space-2) var(--space-3)',
                                    borderRadius: 'var(--radius-md)'
                                }}
                                value={quantity}
                                onChange={(e) => setQuantity(Number(e.target.value))}
                            >
                                {[...Array(Math.min(10, event.availableTickets)).keys()].map(x => (
                                    <option key={x + 1} value={x + 1}>{x + 1}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Total */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 'var(--space-8)',
                        paddingTop: 'var(--space-5)',
                        borderTop: '2px dashed var(--border)',
                        fontSize: '1.4rem',
                        fontWeight: '800',
                        letterSpacing: '-0.02em'
                    }}>
                        <span>Total</span>
                        <span style={{ color: 'var(--text-primary)' }}>Rs. {totalAmount.toFixed(2)}</span>
                    </div>
                </div>

                {/* Payment */}
                <div className="card card-elevated" style={{ padding: 'var(--space-8)' }}>
                    <h2 style={{
                        marginBottom: 'var(--space-6)',
                        fontSize: '1.2rem',
                        paddingBottom: 'var(--space-4)',
                        borderBottom: '1px solid var(--border-light)'
                    }}>
                        Payment Details
                    </h2>

                    {/* Email Delivery */}
                    <div style={{
                        background: 'var(--bg-inset)',
                        padding: 'var(--space-5)',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: 'var(--space-6)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-4)'
                    }}>
                        <div style={{
                            background: 'var(--bg-dark)',
                            color: 'var(--text-inverse)',
                            padding: 'var(--space-3)',
                            borderRadius: 'var(--radius-full)',
                            display: 'flex',
                            flexShrink: 0
                        }}>
                            <FaEnvelope size={16} />
                        </div>
                        <div>
                            <div style={{
                                fontSize: '0.75rem',
                                color: 'var(--text-tertiary)',
                                fontWeight: '700',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                marginBottom: 'var(--space-1)'
                            }}>
                                Delivery Email
                            </div>
                            <div style={{
                                fontWeight: '600',
                                fontSize: '0.95rem',
                                color: 'var(--text-primary)'
                            }}>
                                {user.email}
                            </div>
                        </div>
                    </div>

                    {/* Security Note */}
                    <div style={{
                        border: '1px solid var(--border-light)',
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--space-5)',
                        marginBottom: 'var(--space-8)',
                        background: 'var(--bg-surface)'
                    }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-2)',
                            color: 'var(--success)',
                            marginBottom: 'var(--space-3)',
                            fontWeight: '700',
                            fontSize: '0.85rem'
                        }}>
                            <FaShieldAlt size={14} />
                            <span>Secure Transaction</span>
                        </div>
                        <p style={{
                            color: 'var(--text-secondary)',
                            marginBottom: 0,
                            lineHeight: '1.65',
                            fontSize: '0.9rem'
                        }}>
                            For this demonstration, payment is handled virtually. Click below to confirm your registration and generate your e-ticket instantly.
                        </p>
                    </div>

                    {/* CTA */}
                    <button
                        className="btn btn-primary btn-lg"
                        style={{
                            width: '100%',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: '700'
                        }}
                        onClick={handlePurchase}
                        disabled={isProcessing}
                    >
                        {isProcessing ? (
                            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                                Processing...
                            </span>
                        ) : (
                            <>Pay <span style={{ fontWeight: '800' }}>Rs. {totalAmount.toFixed(2)}</span></>
                        )}
                    </button>
                    <p style={{
                        textAlign: 'center',
                        color: 'var(--text-tertiary)',
                        fontSize: '0.8rem',
                        marginTop: 'var(--space-3)',
                        marginBottom: 0
                    }}>
                        By clicking "Pay", you agree to our Terms of Service.
                    </p>
                </div>
            </div>

            {/* Responsive override */}
            <style>{`
                @media (max-width: 768px) {
                    div[style*="grid-template-columns: 1fr 1fr"] {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </motion.div>
    );
};

export default Checkout;
