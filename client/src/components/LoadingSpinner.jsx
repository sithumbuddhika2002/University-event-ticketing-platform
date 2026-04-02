import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '200px',
      gap: 'var(--space-4)'
    }}>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        style={{
          width: '44px',
          height: '44px',
          border: '3px solid var(--border-light)',
          borderTopColor: 'var(--accent)',
          borderRadius: '50%',
        }}
      />
      <span style={{
        color: 'var(--text-tertiary)',
        fontSize: '0.9rem',
        fontWeight: '500',
        letterSpacing: '0.02em'
      }}>
        Loading...
      </span>
    </div>
  );
};

export default LoadingSpinner;
