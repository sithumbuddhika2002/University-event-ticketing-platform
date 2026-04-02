import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FaUserPlus } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register: registerUser, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !email || !password || !confirmPassword) {
            return toast.error('Please fill in all fields');
        }

        if (password !== confirmPassword) {
            return toast.error('Passwords do not match');
        }

        setIsSubmitting(true);
        const result = await registerUser(name, email, password);
        setIsSubmitting(false);

        if (result.success) {
            toast.success('Registration successful!');
            navigate('/');
        } else {
            toast.error(result.message);
        }
    };

    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '75vh',
            padding: 'var(--space-4)'
        }}>
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className="card card-elevated"
                style={{
                    padding: 'var(--space-10) var(--space-8)',
                    width: '100%',
                    maxWidth: '520px'
                }}
            >
                {/* Logo */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: 'var(--space-8)'
                }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '52px',
                        height: '52px',
                        borderRadius: 'var(--radius-lg)',
                        background: 'var(--bg-dark)',
                        color: 'var(--text-inverse)',
                        marginBottom: 'var(--space-4)'
                    }}>
                        <FaUserPlus size={22} />
                    </div>
                    <h2 style={{
                        fontSize: '1.6rem',
                        fontWeight: '800',
                        letterSpacing: '-0.03em',
                        marginBottom: 'var(--space-2)',
                        color: 'var(--text-primary)'
                    }}>
                        Create an Account
                    </h2>
                    <p style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.95rem'
                    }}>
                        Join UniTix to manage your events
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your full name"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@university.edu"
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-3" style={{ marginBottom: 'var(--space-8)' }}>
                        <div className="form-group mb-0">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create password"
                            />
                        </div>
                        <div className="form-group mb-0">
                            <label className="form-label">Confirm</label>
                            <input
                                type="password"
                                className="form-control"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm password"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg"
                        style={{
                            width: '100%',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: '700'
                        }}
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Creating Account...' : 'Create Account'}
                    </button>
                </form>

                <p style={{
                    textAlign: 'center',
                    marginTop: 'var(--space-6)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem'
                }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{
                        color: 'var(--accent)',
                        fontWeight: '600'
                    }}>
                        Sign In
                    </Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
