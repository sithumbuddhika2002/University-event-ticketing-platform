import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import TicketCard from '../components/TicketCard';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { FaTicketAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import ConfirmModal from '../components/ConfirmModal';

const MyTickets = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [ticketToCancel, setTicketToCancel] = useState(null);

    const fetchTickets = async () => {
        try {
            const { data } = await api.get('/tickets/my-tickets');
            setTickets(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching tickets:', error);
            toast.error('Failed to load your tickets');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, []);

    const handleDownload = async (ticketId) => {
        try {
            const response = await api.get(`/tickets/${ticketId}/download`, {
                responseType: 'blob'
            });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `Ticket-${ticketId}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            toast.success('Downloaded E-Ticket successfully!');
        } catch (error) {
            toast.error('Failed to download ticket');
        }
    };

    const handleCancelClick = (ticketId) => {
        setTicketToCancel(ticketId);
        setIsModalOpen(true);
    };

    const confirmCancel = async () => {
        if (!ticketToCancel) return;

        const ticketId = ticketToCancel;
        setIsModalOpen(false);
        setTicketToCancel(null);

        try {
            await api.post(`/tickets/${ticketId}/cancel`);
            toast.success('Ticket cancelled successfully');
            fetchTickets();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to cancel ticket');
        }
    };

    const closeCancelModal = () => {
        setIsModalOpen(false);
        setTicketToCancel(null);
    };

    if (loading) return <div style={{ padding: 'var(--space-16) 0' }}><LoadingSpinner /></div>;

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
                    <FaTicketAlt size={20} />
                </div>
                <div>
                    <span className="section-label" style={{ marginBottom: 'var(--space-1)' }}>Account</span>
                    <h1 className="section-title" style={{ marginBottom: 0 }}>My Tickets</h1>
                </div>
            </div>

            {tickets.length === 0 ? (
                <div className="empty-state">
                    <div className="empty-state-icon">
                        <FaTicketAlt />
                    </div>
                    <h3>No tickets yet</h3>
                    <p>You haven't purchased any tickets. Browse events to find something you like!</p>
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
                        {tickets.length} ticket{tickets.length !== 1 ? 's' : ''}
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                        {tickets.map((ticket, idx) => (
                            <motion.div
                                key={ticket._id}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.4, 0, 0.2, 1] }}
                            >
                                <TicketCard
                                    ticket={ticket}
                                    onDownload={handleDownload}
                                    onCancel={handleCancelClick}
                                    isAdmin={false}
                                />
                            </motion.div>
                        ))}
                    </div>

                    <ConfirmModal
                        isOpen={isModalOpen}
                        onClose={closeCancelModal}
                        onConfirm={confirmCancel}
                        title="Cancel Ticket"
                        message="Are you sure you want to cancel this ticket? The quantity will be returned to the event available tickets pool."
                        confirmText="Cancel Ticket"
                        cancelText="Keep Ticket"
                        type="danger"
                    />
                </>
            )}
        </motion.div>
    );
};

export default MyTickets;
