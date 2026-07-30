import React from 'react';
import { User, Bell, HelpCircle } from 'lucide-react';

export default function Header({ currentUser }) {
  return (
    <header className="top-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <h2 style={{ fontSize: '1.15rem', fontWeight: 600 }}>JS - C1 Assignment - July 2026</h2>
        <span style={{
          background: 'rgba(99, 102, 241, 0.15)',
          color: '#818cf8',
          padding: '0.2rem 0.6rem',
          borderRadius: '9999px',
          fontSize: '0.725rem',
          fontWeight: 600,
          border: '1px solid rgba(99, 102, 241, 0.3)'
        }}>
          Competency: JS
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          <User size={18} color="#818cf8" />
          <span>{currentUser ? currentUser.name : 'Loading...'}</span>
        </div>
      </div>
    </header>
  );
}
