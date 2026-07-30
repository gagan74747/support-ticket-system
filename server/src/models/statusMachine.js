/**
 * Ticket Status State Machine
 * Enforces valid status transition rules as per specification:
 * 
 * Open         -> In Progress
 * In Progress  -> Resolved
 * Resolved     -> Closed
 * Open         -> Cancelled
 * In Progress  -> Cancelled
 * 
 * Terminal states (Closed, Cancelled) cannot transition anywhere.
 * Invalid transitions must be rejected by backend and frontend.
 */

const STATUSES = {
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed',
  CANCELLED: 'Cancelled'
};

const ALLOWED_TRANSITIONS = {
  [STATUSES.OPEN]: [STATUSES.IN_PROGRESS, STATUSES.CANCELLED],
  [STATUSES.IN_PROGRESS]: [STATUSES.RESOLVED, STATUSES.CANCELLED],
  [STATUSES.RESOLVED]: [STATUSES.CLOSED],
  [STATUSES.CLOSED]: [],
  [STATUSES.CANCELLED]: []
};

/**
 * Checks if a transition from currentStatus to nextStatus is valid.
 * @param {string} currentStatus 
 * @param {string} nextStatus 
 * @returns {boolean}
 */
function isValidTransition(currentStatus, nextStatus) {
  if (currentStatus === nextStatus) {
    return true; // No status change is allowed during general edit
  }
  const allowed = ALLOWED_TRANSITIONS[currentStatus];
  if (!allowed) {
    return false;
  }
  return allowed.includes(nextStatus);
}

/**
 * Gets array of allowed next statuses for a given current status.
 * @param {string} currentStatus 
 * @returns {string[]}
 */
function getValidTransitions(currentStatus) {
  return ALLOWED_TRANSITIONS[currentStatus] || [];
}

module.exports = {
  STATUSES,
  ALLOWED_TRANSITIONS,
  isValidTransition,
  getValidTransitions
};
