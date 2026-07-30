import React from 'react';
import { LayoutDashboard, Ticket, PlusCircle, User, ShieldCheck } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, currentUser, setCurrentUser, users }) {
  return (
    <aside className="sidebar">
      {/* Brand / Logo */}
      <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', fontWeight: 800, fontSize: '1.1rem'
          }}>
            TTN
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: '1rem', color: '#fff' }}>Code Pulse</div>
            <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>Support Ticket System</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`btn ${activeTab === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ justifyContent: 'flex-start' }}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </button>

        <button
          onClick={() => setActiveTab('tickets')}
          className={`btn ${activeTab === 'tickets' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ justifyContent: 'flex-start' }}
        >
          <Ticket size={18} />
          All Tickets
        </button>

        <button
          onClick={() => setActiveTab('create')}
          className={`btn ${activeTab === 'create' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ justifyContent: 'flex-start' }}
        >
          <PlusCircle size={18} />
          Create Ticket
        </button>
      </nav>

      {/* User Switcher (Simulates logged-in user) */}
      <div style={{
        paddingTop: '1rem',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
      }}>
        <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
          Simulated User
        </div>
        <select
          value={currentUser ? currentUser.id : ''}
          onChange={(e) => {
            const selected = users.find(u => u.id === Number(e.target.value));
            if (selected) setCurrentUser(selected);
          }}
          className="form-select"
          style={{ fontSize: '0.85rem' }}
        >
          {users.map(u => (
            <option key={u.id} value={u.id}>
              {u.name} ({u.role})
            </option>
          ))}
        </select>

        {currentUser && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.775rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
            <ShieldCheck size={14} color="#34d399" />
            <span>Role: <strong style={{ color: '#fff' }}>{currentUser.role}</strong></span>
          </div>
        )}
      </div>
    </aside>
  );
}
