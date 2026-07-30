import React from 'react';
import { Circle, Clock, CheckCircle2, Archive, XCircle } from 'lucide-react';

const STATUS_ICONS = {
  'Open': Circle,
  'In Progress': Clock,
  'Resolved': CheckCircle2,
  'Closed': Archive,
  'Cancelled': XCircle
};

export default function StatusBadge({ status }) {
  const Icon = STATUS_ICONS[status] || Circle;
  const statusClass = `status-${(status || 'Open').replace(/\s+/g, '-')}`;

  return (
    <span className={`badge-status ${statusClass}`}>
      <Icon size={12} />
      {status}
    </span>
  );
}
