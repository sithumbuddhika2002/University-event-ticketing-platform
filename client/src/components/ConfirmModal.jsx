import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaExclamationTriangle } from 'react-icons/fa';
import './ConfirmModal.css';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, confirmText, cancelText, type = 'danger' }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <div className="modal-overlay">
                    <motion.div
                        className="modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />
                    <motion.div
                        className="modal-content"
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <div className={`modal-icon-container ${type}`}>
                            <FaExclamationTriangle size={24} />
                        </div>
                        <h2 className="modal-title">{title}</h2>
                        <p className="modal-message">{message}</p>
                        <div className="modal-actions">
                            <button className="btn btn-outline" onClick={onClose}>
                                {cancelText || 'Cancel'}
                            </button>
                            <button
                                className={`btn ${type === 'danger' ? 'btn-danger' : 'btn-primary'}`}
                                onClick={onConfirm}
                            >
                                {confirmText || 'Confirm'}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ConfirmModal;
