import React from 'react';
import { AlertCircle, CheckCircle, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div className={`toast-notification ${isError ? 'toast-error' : 'toast-success'}`}>
      {isError ? <AlertCircle size={20} color="#f87171" /> : <CheckCircle size={20} color="#34d399" />}
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{toast.title || (isError ? 'Error' : 'Success')}</div>
        <div style={{ fontSize: '0.825rem', color: '#94a3b8' }}>{toast.message}</div>
      </div>
      <button
        onClick={onClose}
        style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '0.2rem' }}
      >
        <X size={16} />
      </button>
    </div>
  );
}
