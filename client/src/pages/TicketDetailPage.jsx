import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import PriorityBadge from '../components/PriorityBadge';
import { ArrowLeft, Send, Edit, Save, X, AlertTriangle, ShieldCheck, User } from 'lucide-react';

export default function TicketDetailPage({ ticketId, onBack, currentUser, users, setToast }) {
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  // Edit form state
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editPriority, setEditPriority] = useState('');
  const [editAssignee, setEditAssignee] = useState('');

  // Comment state
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  // Status transition state
  const [changingStatus, setChangingStatus] = useState(false);
  const [statusError, setStatusError] = useState(null);

  useEffect(() => {
    fetchTicketDetail();
  }, [ticketId]);

  async function fetchTicketDetail() {
    try {
      setLoading(true);
      const data = await api.getTicketById(ticketId);
      setTicket(data);
      setEditTitle(data.title);
      setEditDesc(data.description);
      setEditPriority(data.priority);
      setEditAssignee(data.assigned_to ? String(data.assigned_to) : '');
    } catch (err) {
      setToast({ type: 'error', title: 'Error Loading Ticket', message: err.message });
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveEdit() {
    try {
      const updates = {
        title: editTitle,
        description: editDesc,
        priority: editPriority,
        assigned_to: editAssignee ? Number(editAssignee) : null
      };

      const updated = await api.updateTicket(ticketId, updates);
      setTicket(prev => ({ ...prev, ...updated }));
      setIsEditing(false);
      setToast({ type: 'success', title: 'Ticket Updated', message: 'Ticket details updated successfully' });
    } catch (err) {
      setToast({ type: 'error', title: 'Update Failed', message: err.message });
    }
  }

  async function handleStatusChange(newStatus) {
    try {
      setChangingStatus(true);
      setStatusError(null);

      const response = await api.updateTicketStatus(ticketId, newStatus);
      
      // Refresh ticket detail
      await fetchTicketDetail();

      setToast({
        type: 'success',
        title: 'Status Updated',
        message: `Status transitioned to "${newStatus}"`
      });
    } catch (err) {
      setStatusError(err.message || 'Status transition failed');
      setToast({
        type: 'error',
        title: 'Transition Rejected by State Machine',
        message: err.message
      });
    } finally {
      setChangingStatus(false);
    }
  }

  async function handleAddComment(e) {
    e.preventDefault();
    if (!commentText.trim()) return;

    try {
      setSubmittingComment(true);
      await api.addComment(ticketId, {
        message: commentText.trim(),
        created_by: currentUser.id
      });
      setCommentText('');
      await fetchTicketDetail();
      setToast({ type: 'success', title: 'Comment Added', message: 'Comment posted successfully' });
    } catch (err) {
      setToast({ type: 'error', title: 'Comment Failed', message: err.message });
    } finally {
      setSubmittingComment(false);
    }
  }

  if (loading) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        Loading ticket details...
      </div>
    );
  }

  if (!ticket) {
    return (
      <div style={{ padding: '3rem', textAlign: 'center', color: '#f87171' }}>
        Ticket not found.
        <br />
        <button className="btn btn-secondary" onClick={onBack} style={{ marginTop: '1rem' }}>
          <ArrowLeft size={16} /> Back to List
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Back Button & Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn btn-secondary" onClick={onBack}>
          <ArrowLeft size={16} /> Back to Assignments
        </button>

        {!isEditing ? (
          <button className="btn btn-secondary" onClick={() => setIsEditing(true)}>
            <Edit size={16} /> Edit Ticket
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn btn-primary" onClick={handleSaveEdit}>
              <Save size={16} /> Save Changes
            </button>
            <button className="btn btn-secondary" onClick={() => setIsEditing(false)}>
              <X size={16} /> Cancel
            </button>
          </div>
        )}
      </div>

      {/* Main Ticket Card */}
      <div className="glass-card">
        {/* Top Header info */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <span style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 700 }}>Ticket #{ticket.id}</span>
            {!isEditing ? (
              <h1 style={{ fontSize: '1.5rem', marginTop: '0.25rem' }}>{ticket.title}</h1>
            ) : (
              <div className="form-group" style={{ marginTop: '0.5rem' }}>
                <input
                  type="text"
                  className="form-control"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  style={{ fontSize: '1.25rem', fontWeight: 'bold' }}
                />
              </div>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Priority</div>
              {!isEditing ? (
                <PriorityBadge priority={ticket.priority} />
              ) : (
                <select
                  className="form-select"
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value)}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              )}
            </div>

            <div>
              <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Current Status</div>
              <StatusBadge status={ticket.status} />
            </div>
          </div>
        </div>

        {/* State Machine Transition Toolbar (Signature Feature) */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid var(--border-glow)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem'
        }}>
          <div style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={16} color="#818cf8" />
            <span>State Machine Controls (Current Status: <strong style={{ color: '#fff' }}>{ticket.status}</strong>)</span>
          </div>

          {ticket.validNextStatuses && ticket.validNextStatuses.length > 0 ? (
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>Allowed Next Transitions:</span>
              {ticket.validNextStatuses.map(status => (
                <button
                  key={status}
                  disabled={changingStatus}
                  className="btn btn-primary"
                  style={{
                    fontSize: '0.825rem',
                    padding: '0.4rem 0.9rem',
                    background: status === 'Cancelled' ? 'rgba(239, 68, 68, 0.2)' : undefined,
                    borderColor: status === 'Cancelled' ? 'rgba(239, 68, 68, 0.4)' : undefined,
                    color: status === 'Cancelled' ? '#f87171' : undefined
                  }}
                  onClick={() => handleStatusChange(status)}
                >
                  Move to {status}
                </button>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: '0.825rem', color: 'var(--text-dim)', fontStyle: 'italic' }}>
              This ticket is in terminal status ("{ticket.status}"). No further status transitions allowed.
            </div>
          )}

          {statusError && (
            <div style={{ marginTop: '0.75rem', color: '#f87171', fontSize: '0.825rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertTriangle size={14} />
              <span>{statusError}</span>
            </div>
          )}
        </div>

        {/* Details Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Description */}
          <div>
            <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Description</h3>
            {!isEditing ? (
              <p style={{
                color: 'var(--text-main)',
                lineHeight: 1.7,
                whiteSpace: 'pre-wrap',
                background: 'rgba(15, 23, 42, 0.4)',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)'
              }}>
                {ticket.description}
              </p>
            ) : (
              <textarea
                className="form-control"
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                rows={6}
              />
            )}
          </div>

          {/* Metadata Sidebar */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.4)',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Created By</div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: '0.2rem' }}>
                {ticket.creator_name} ({ticket.creator_email})
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Assigned To</div>
              {!isEditing ? (
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: '0.2rem' }}>
                  {ticket.assignee_name ? `${ticket.assignee_name} (${ticket.assignee_email})` : <span style={{ color: 'var(--text-dim)' }}>Unassigned</span>}
                </div>
              ) : (
                <select
                  className="form-select"
                  value={editAssignee}
                  onChange={(e) => setEditAssignee(e.target.value)}
                  style={{ marginTop: '0.25rem' }}
                >
                  <option value="">Unassigned</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Created At</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '0.2rem' }}>
                {new Date(ticket.created_at).toLocaleString('en-GB')}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Last Updated</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginTop: '0.2rem' }}>
                {new Date(ticket.updated_at).toLocaleString('en-GB')}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Comments Thread Section */}
      <div className="glass-card">
        <h3 style={{ marginBottom: '1.25rem' }}>
          Comments & Discussion ({ticket.comments ? ticket.comments.length : 0})
        </h3>

        {/* Existing Comments */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          {ticket.comments && ticket.comments.length > 0 ? (
            ticket.comments.map(c => (
              <div
                key={c.id}
                style={{
                  background: 'rgba(15, 23, 42, 0.5)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{
                      width: '28px', height: '28px', borderRadius: '50%',
                      background: 'var(--primary-light)', color: 'var(--primary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: '0.8rem'
                    }}>
                      {c.author_name ? c.author_name[0] : 'U'}
                    </div>
                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{c.author_name}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({c.author_role})</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
                    {new Date(c.created_at).toLocaleString('en-GB')}
                  </span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', whiteSpace: 'pre-wrap', paddingLeft: '2.25rem' }}>
                  {c.message}
                </p>
              </div>
            ))
          ) : (
            <div style={{ color: 'var(--text-dim)', fontStyle: 'italic', fontSize: '0.875rem' }}>
              No comments yet on this ticket.
            </div>
          )}
        </div>

        {/* Add Comment Form */}
        <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '0.75rem' }}>
          <input
            type="text"
            className="form-control"
            placeholder={`Add a comment as ${currentUser ? currentUser.name : 'User'}...`}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            disabled={submittingComment}
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submittingComment || !commentText.trim()}
          >
            <Send size={16} />
            Post Comment
          </button>
        </form>
      </div>
    </div>
  );
}
