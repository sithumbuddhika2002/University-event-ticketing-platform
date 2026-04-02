import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';
import { FaEdit, FaTrashAlt, FaPlus, FaCalendarAlt, FaCog } from 'react-icons/fa';

const AdminDashboard = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        title: '', description: '', date: '', time: '', venue: '', category: 'Conferences', totalTickets: 100, price: 0, image: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [editId, setEditId] = useState(null);
    const [uploading, setUploading] = useState(false);

    const fetchEvents = async () => {
        try {
            const { data } = await api.get('/events');
            setEvents(data);
            setLoading(false);
        } catch (error) {
            toast.error('Failed to load events');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const uploadData = new FormData();
        uploadData.append('image', file);
        try {
            setUploading(true);
            const { data } = await api.post('/upload', uploadData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setFormData(prev => ({ ...prev, image: `http://localhost:5000${data.image}` }));
            setUploading(false);
            toast.success("Image uploaded successfully");
        } catch (error) {
            toast.error("Image upload failed");
            setUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/events/${editId}`, formData);
                toast.success('Event updated successfully');
            } else {
                await api.post('/events', formData);
                toast.success('Event created successfully');
            }
            setFormData({
                title: '', description: '', date: '', time: '', venue: '', category: 'Conferences', totalTickets: 100, price: 0, image: ''
            });
            setIsEditing(false);
            setEditId(null);
            fetchEvents();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to save event');
        }
    };

    const handleEdit = (event) => {
        setFormData({
            title: event.title,
            description: event.description,
            date: event.date.split('T')[0],
            time: event.time,
            venue: event.venue,
            category: event.category,
            totalTickets: event.totalTickets,
            price: event.price,
            image: event.image
        });
        setIsEditing(true);
        setEditId(event._id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await api.delete(`/events/${id}`);
                toast.success('Event deleted');
                fetchEvents();
            } catch (error) {
                toast.error('Failed to delete event');
            }
        }
    };

    const resetForm = () => {
        setIsEditing(false);
        setEditId(null);
        setFormData({
            title: '', description: '', date: '', time: '', venue: '', category: 'Conferences', totalTickets: 100, price: 0, image: ''
        });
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
                    <FaCog size={20} />
                </div>
                <div>
                    <span className="section-label" style={{ marginBottom: 'var(--space-1)' }}>Management</span>
                    <h1 className="section-title" style={{ marginBottom: 0 }}>Admin Dashboard</h1>
                </div>
            </div>

            {/* Event Form */}
            <div className="card card-elevated" style={{
                padding: 'var(--space-8)',
                marginBottom: 'var(--space-8)'
            }}>
                <h2 style={{
                    marginBottom: 'var(--space-6)',
                    fontSize: '1.2rem',
                    paddingBottom: 'var(--space-4)',
                    borderBottom: '1px solid var(--border-light)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-2)'
                }}>
                    {isEditing ? <FaEdit size={16} color="var(--accent)" /> : <FaPlus size={16} color="var(--accent)" />}
                    {isEditing ? 'Edit Event Details' : 'Create New Event'}
                </h2>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="form-group mb-0" style={{ gridColumn: 'span 2' }}>
                            <label className="form-label">Event Title</label>
                            <input type="text" name="title" className="form-control" value={formData.title} onChange={handleInputChange} required placeholder="Enter event title" />
                        </div>
                        <div className="form-group mb-0" style={{ gridColumn: 'span 2' }}>
                            <label className="form-label">Description</label>
                            <textarea name="description" className="form-control" rows="4" value={formData.description} onChange={handleInputChange} required placeholder="Describe the event..." />
                        </div>
                        <div className="form-group mb-0">
                            <label className="form-label">Date</label>
                            <input type="date" name="date" className="form-control" value={formData.date} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group mb-0">
                            <label className="form-label">Time</label>
                            <input type="time" name="time" className="form-control" value={formData.time} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group mb-0">
                            <label className="form-label">Venue</label>
                            <input type="text" name="venue" className="form-control" value={formData.venue} onChange={handleInputChange} required placeholder="Enter venue" />
                        </div>
                        <div className="form-group mb-0">
                            <label className="form-label">Category</label>
                            <select name="category" className="form-control" value={formData.category} onChange={handleInputChange} required>
                                {['Conferences', 'Workshops', 'Concerts', 'Sports', 'Exhibitions', 'Career Fairs', 'Other'].map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group mb-0">
                            <label className="form-label">Total Tickets</label>
                            <input type="number" name="totalTickets" className="form-control" min="1" value={formData.totalTickets} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group mb-0">
                            <label className="form-label">Price (Rs.)</label>
                            <input type="number" name="price" className="form-control" min="0" step="0.01" value={formData.price} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group mb-0" style={{ gridColumn: 'span 2' }}>
                            <label className="form-label">Event Image</label>
                            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                                <input type="text" name="image" className="form-control" value={formData.image} onChange={handleInputChange} placeholder="Image URL" style={{ flex: 1 }} />
                                <input type="file" id="image-upload" style={{ display: 'none' }} accept="image/*" onChange={handleImageUpload} />
                                <label htmlFor="image-upload" className="btn btn-outline" style={{ cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center' }}>
                                    {uploading ? 'Uploading...' : 'Upload Image'}
                                </label>
                            </div>
                        </div>
                    </div>

                    <div style={{
                        display: 'flex',
                        gap: 'var(--space-3)',
                        marginTop: 'var(--space-6)',
                        paddingTop: 'var(--space-6)',
                        borderTop: '1px solid var(--border-light)'
                    }}>
                        <button type="submit" className="btn btn-primary" style={{
                            padding: 'var(--space-3) var(--space-8)',
                            fontWeight: '700'
                        }}>
                            {isEditing ? 'Update Event' : 'Create Event'}
                        </button>
                        {isEditing && (
                            <button type="button" className="btn btn-outline" onClick={resetForm} style={{
                                padding: 'var(--space-3) var(--space-8)'
                            }}>
                                Cancel Edit
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* Events Table */}
            <div className="card card-elevated" style={{ padding: 'var(--space-8)' }}>
                <h2 style={{
                    marginBottom: 'var(--space-6)',
                    fontSize: '1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--space-2)'
                }}>
                    <FaCalendarAlt size={16} color="var(--accent)" />
                    Manage Events
                    <span className="badge badge-accent" style={{ marginLeft: 'var(--space-2)' }}>
                        {events.length}
                    </span>
                </h2>

                <div style={{
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    border: '1px solid var(--border-light)'
                }}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{
                            width: '100%',
                            borderCollapse: 'collapse',
                            textAlign: 'left',
                            minWidth: '600px'
                        }}>
                            <thead>
                                <tr style={{ background: 'var(--bg-inset)' }}>
                                    <th style={thStyle}>Title</th>
                                    <th style={thStyle}>Date & Time</th>
                                    <th style={thStyle}>Tickets</th>
                                    <th style={thStyle}>Price</th>
                                    <th style={{ ...thStyle, textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {events.map((evt) => (
                                    <tr key={evt._id} style={{
                                        borderBottom: '1px solid var(--border-light)',
                                        transition: 'var(--transition-fast)'
                                    }}
                                        onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-inset)'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                    >
                                        <td style={tdStyle}>
                                            <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                                                {evt.title}
                                            </span>
                                        </td>
                                        <td style={tdStyle}>
                                            <div style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                                                {new Date(evt.date).toLocaleDateString()}
                                            </div>
                                            <div style={{
                                                color: 'var(--text-tertiary)',
                                                fontSize: '0.8rem',
                                                marginTop: 'var(--space-1)'
                                            }}>
                                                {evt.time}
                                            </div>
                                        </td>
                                        <td style={tdStyle}>
                                            <span style={{
                                                fontWeight: '700',
                                                color: evt.availableTickets > 0 ? 'var(--success)' : 'var(--danger)',
                                                fontSize: '0.9rem'
                                            }}>
                                                {evt.availableTickets}
                                            </span>
                                            <span style={{
                                                color: 'var(--text-tertiary)',
                                                fontSize: '0.85rem'
                                            }}>
                                                {' '}/ {evt.totalTickets}
                                            </span>
                                        </td>
                                        <td style={tdStyle}>
                                            <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>
                                                Rs. {evt.price.toFixed(2)}
                                            </span>
                                        </td>
                                        <td style={{ ...tdStyle, textAlign: 'right' }}>
                                            <div style={{
                                                display: 'flex',
                                                gap: 'var(--space-2)',
                                                justifyContent: 'flex-end'
                                            }}>
                                                <button
                                                    className="btn btn-ghost btn-sm"
                                                    style={{
                                                        color: 'var(--accent)',
                                                        gap: 'var(--space-1)',
                                                        fontSize: '0.82rem'
                                                    }}
                                                    onClick={() => handleEdit(evt)}
                                                >
                                                    <FaEdit size={12} /> Edit
                                                </button>
                                                <button
                                                    className="btn btn-ghost btn-sm"
                                                    style={{
                                                        color: 'var(--danger)',
                                                        gap: 'var(--space-1)',
                                                        fontSize: '0.82rem'
                                                    }}
                                                    onClick={() => handleDelete(evt._id)}
                                                >
                                                    <FaTrashAlt size={12} /> Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {events.length === 0 && (
                                    <tr>
                                        <td colSpan="5" style={{
                                            padding: 'var(--space-12) var(--space-4)',
                                            textAlign: 'center',
                                            color: 'var(--text-tertiary)'
                                        }}>
                                            <div style={{ fontSize: '1rem', marginBottom: 'var(--space-2)' }}>No events found</div>
                                            <div style={{ fontSize: '0.9rem' }}>Create a new event using the form above.</div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const thStyle = {
    padding: 'var(--space-4) var(--space-4)',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    borderBottom: '1px solid var(--border)'
};

const tdStyle = {
    padding: 'var(--space-4) var(--space-4)',
    fontSize: '0.9rem',
    color: 'var(--text-primary)'
};

export default AdminDashboard;
