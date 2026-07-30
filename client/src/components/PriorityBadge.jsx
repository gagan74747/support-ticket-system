import React from 'react';

export default function PriorityBadge({ priority }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
      <span className={`priority-dot priority-${priority}`} />
      <span>{priority}</span>
    </span>
  );
}
