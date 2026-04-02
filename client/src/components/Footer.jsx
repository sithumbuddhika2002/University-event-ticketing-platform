import React from 'react';
import { Link } from 'react-router-dom';
import { FaTicketAlt } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={{
            backgroundColor: 'var(--bg-surface)',
            borderTop: '1px solid var(--border-light)',
            marginTop: 'auto'
        }}>
            <div style={{
                maxWidth: 'var(--max-width)',
                margin: '0 auto',
                padding: 'var(--space-16) var(--space-8) var(--space-8)'
            }}>
                <div className="grid grid-cols-3 gap-5" style={{ marginBottom: 'var(--space-12)' }}>
                    {/* Brand */}
                    <div>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--space-2)',
                            marginBottom: 'var(--space-4)',
                            fontSize: '1.25rem',
                            fontWeight: '800',
                            letterSpacing: '-0.03em',
                            color: 'var(--text-primary)'
                        }}>
                            <FaTicketAlt style={{ color: 'var(--accent)' }} />
                            UniTix
                        </div>
                        <p style={{
                            color: 'var(--text-secondary)',
                            fontSize: '0.95rem',
                            lineHeight: '1.7',
                            maxWidth: '280px'
                        }}>
                            Your premium portal for university event ticketing and registration.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{
                            fontSize: '0.85rem',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            color: 'var(--text-tertiary)',
                            marginBottom: 'var(--space-4)'
                        }}>
                            Quick Links
                        </h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            {[
                                { to: '/events', label: 'Browse Events' },
                                { to: '/login', label: 'Login' },
                                { to: '/register', label: 'Register' },
                            ].map(link => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        style={{
                                            color: 'var(--text-secondary)',
                                            fontSize: '0.95rem',
                                            fontWeight: '500',
                                            transition: 'var(--transition-fast)'
                                        }}
                                        onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                                        onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 style={{
                            fontSize: '0.85rem',
                            fontWeight: '700',
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            color: 'var(--text-tertiary)',
                            marginBottom: 'var(--space-4)'
                        }}>
                            Get in Touch
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                                support@unitix.edu.lk
                            </span>
                            <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                                +94 77 123 4567
                            </span>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div style={{
                    borderTop: '1px solid var(--border-light)',
                    paddingTop: 'var(--space-6)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 'var(--space-4)'
                }}>
                    <p style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem', margin: 0 }}>
                        &copy; {new Date().getFullYear()} UniTix. All rights reserved.
                    </p>
                    <div style={{
                        display: 'flex',
                        gap: 'var(--space-6)',
                        fontSize: '0.85rem'
                    }}>
                        <span style={{ color: 'var(--text-tertiary)', cursor: 'pointer' }}>Terms</span>
                        <span style={{ color: 'var(--text-tertiary)', cursor: 'pointer' }}>Privacy</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
