import React from 'react';
import { motion } from 'framer-motion';
import { FaDownload, FaTimes, FaUndo, FaTicketAlt, FaCalendarAlt } from 'react-icons/fa';

const TicketCard = ({ ticket, onDownload, onCancel, onRefund, isAdmin }) => {
    const isCancelled = ticket.status === 'cancelled';
    const isRefunded = ticket.status === 'refunded';

    let statusColor = 'var(--success)';
    let statusBg = 'var(--success-soft)';
    if (isCancelled) { statusColor = 'var(--warning)'; statusBg = 'var(--warning-soft)'; }
    if (isRefunded) { statusColor = 'var(--danger)'; statusBg = 'var(--danger-soft)'; }

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="card"
            style={{
                display: 'flex',
                flexDirection: 'column',
                borderLeft: `4px solid ${statusColor}`,
                boxShadow: 'var(--shadow-sm)'
            }}
        >
            {/* Content */}
            <div style={{ padding: 'var(--space-5)', flexGrow: 1 }}>
                {/* Header */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 'var(--space-4)'
                }}>
                    <span style={{
                        background: statusBg,
                        color: statusColor,
                        padding: '0.3rem 0.7rem',
                        borderRadius: 'var(--radius-full)',
                        fontSize: '0.75rem',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em'
                    }}>
                        {ticket.status}
                    </span>
                    <span style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.8rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-1)',
                        fontWeight: '500',
                        fontFamily: 'monospace',
                        letterSpacing: '0.02em'
                    }}>
                        <FaTicketAlt size={12} /> {ticket.ticketCode}
                    </span>
                </div>

                {/* Event Info */}
                <h3 style={{
                    margin: '0 0 var(--space-2) 0',
                    fontSize: '1.1rem',
                    color: 'var(--text-primary)',
                    fontWeight: '700',
                    lineHeight: '1.3'
                }}>
                    {ticket.event?.title || 'Unknown Event'}
                </h3>

                <div style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-2)',
                    marginBottom: 'var(--space-5)'
                }}>
                    <FaCalendarAlt size={12} />
                    {ticket.event ? new Date(ticket.event.date).toLocaleDateString() : 'N/A'}
                </div>

                {/* Stats */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 'var(--space-4)',
                    background: 'var(--bg-inset)',
                    padding: 'var(--space-4)',
                    borderRadius: 'var(--radius-md)'
                }}>
                    <div>
                        <div style={{
                            fontSize: '0.75rem',
                            color: 'var(--text-tertiary)',
                            marginBottom: 'var(--space-1)',
                            fontWeight: '600',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                        }}>
                            Quantity
                        </div>
                        <div style={{
                            fontWeight: '800',
                            color: 'var(--text-primary)',
                            fontSize: '1.1rem'
                        }}>
                            {ticket.quantity}
                        </div>
                    </div>
                    <div>
                        <div style={{
                            fontSize: '0.75rem',
                            color: 'var(--text-tertiary)',
                            marginBottom: 'var(--space-1)',
                            fontWeight: '600',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em'
                        }}>
                            Total Paid
                        </div>
                        <div style={{
                            fontWeight: '800',
                            color: 'var(--text-primary)',
                            fontSize: '1.1rem'
                        }}>
                            Rs. {ticket.totalPrice.toFixed(2)}
                        </div>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div style={{
                display: 'flex',
                borderTop: '1px dashed var(--border)',
                background: 'var(--bg-surface)'
            }}>
                <button
                    className="btn btn-ghost"
                    style={{
                        flex: 1,
                        borderRadius: 0,
                        color: 'var(--accent)',
                        borderRight: '1px dashed var(--border)',
                        padding: 'var(--space-3) var(--space-4)',
                        fontSize: '0.85rem',
                        fontWeight: '600'
                    }}
                    onClick={() => onDownload(ticket._id)}
                    disabled={isCancelled || isRefunded}
                >
                    <FaDownload size={13} /> Download
                </button>

                {isAdmin ? (
                    <button
                        className="btn btn-ghost"
                        style={{
                            flex: 1,
                            borderRadius: 0,
                            color: 'var(--danger)',
                            padding: 'var(--space-3) var(--space-4)',
                            fontSize: '0.85rem',
                            fontWeight: '600'
                        }}
                        onClick={() => onRefund(ticket._id)}
                        disabled={isRefunded || isCancelled}
                    >
                        <FaUndo size={13} /> Refund
                    </button>
                ) : (
                    <button
                        className="btn btn-ghost"
                        style={{
                            flex: 1,
                            borderRadius: 0,
                            color: 'var(--danger)',
                            padding: 'var(--space-3) var(--space-4)',
                            fontSize: '0.85rem',
                            fontWeight: '600'
                        }}
                        onClick={() => onCancel(ticket._id)}
                        disabled={isCancelled || isRefunded}
                    >
                        <FaTimes size={13} /> Cancel
                    </button>
                )}
            </div>
        </motion.div>
    );
};

export default TicketCard;
