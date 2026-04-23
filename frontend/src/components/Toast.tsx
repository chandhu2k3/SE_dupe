'use client';

import { useState, useEffect } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  duration?: number;
  onClose: () => void;
}

export default function Toast({ message, type = 'info', duration = 3000, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const colors = {
    success: { bg: '#d4edda', border: '#c3e6cb', text: '#155724' },
    error: { bg: '#f8d7da', border: '#f5c6cb', text: '#721c24' },
    info: { bg: '#d1ecf1', border: '#bee5eb', text: '#0c5460' },
  };

  const c = colors[type];

  return (
    <div style={{
      position: 'fixed', top: '1rem', right: '1rem', zIndex: 1000,
      padding: '1rem 1.5rem', borderRadius: '8px',
      backgroundColor: c.bg, border: 1px solid , color: c.text,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)', maxWidth: '400px',
    }}>
      {message}
    </div>
  );
}
