import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { FaTicketAlt } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login, user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate('/');
        }
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!email || !password) {
            return toast.error('Please fill in all fields');
        }

        setIsSubmitting(true);
        const result = await login(email, password);
        setIsSubmitting(false);

        if (result.success) {
            toast.success('Login successful!');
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
                    maxWidth: '420px'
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
                        <FaTicketAlt size={22} />
                    </div>
                    <h2 style={{
                        fontSize: '1.6rem',
                        fontWeight: '800',
                        letterSpacing: '-0.03em',
                        marginBottom: 'var(--space-2)',
                        color: 'var(--text-primary)'
                    }}>
                        Welcome Back
                    </h2>
                    <p style={{
                        color: 'var(--text-secondary)',
                        fontSize: '0.95rem'
                    }}>
                        Login to your UniTix account
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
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
                    <div className="form-group" style={{ marginBottom: 'var(--space-8)' }}>
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                        />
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
                        {isSubmitting ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p style={{
                    textAlign: 'center',
                    marginTop: 'var(--space-6)',
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem'
                }}>
                    Don&apos;t have an account?{' '}
                    <Link to="/register" style={{
                        color: 'var(--accent)',
                        fontWeight: '600'
                    }}>
                        Register
                    </Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Login;
