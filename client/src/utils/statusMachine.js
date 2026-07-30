/**
 * Frontend Status State Machine Rules
 * Keeps frontend UI consistent with backend rules
 */

export const STATUSES = {
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed',
  CANCELLED: 'Cancelled'
};

export const ALLOWED_TRANSITIONS = {
  [STATUSES.OPEN]: [STATUSES.IN_PROGRESS, STATUSES.CANCELLED],
  [STATUSES.IN_PROGRESS]: [STATUSES.RESOLVED, STATUSES.CANCELLED],
  [STATUSES.RESOLVED]: [STATUSES.CLOSED],
  [STATUSES.CLOSED]: [],
  [STATUSES.CANCELLED]: []
};

export function getValidTransitions(currentStatus) {
  return ALLOWED_TRANSITIONS[currentStatus] || [];
}

export function isValidTransition(currentStatus, nextStatus) {
  if (currentStatus === nextStatus) return true;
  const allowed = ALLOWED_TRANSITIONS[currentStatus] || [];
  return allowed.includes(nextStatus);
}
