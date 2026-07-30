# Code Review & Refactoring Report

## Peer / Self Code Review Audit

### 1. State Machine Mechanics
- **Finding:** Initial state machine logic checked transition rules inside route handlers directly.
- **Refactoring:** Extracted state machine rules into `server/src/models/statusMachine.js` as pure functions. This improves testability and allows frontend utility re-use without duplication.

### 2. Error Response Consistency
- **Finding:** Different endpoints returned error messages under inconsistent JSON keys (`msg`, `error`, `message`).
- **Refactoring:** Standardized all error payloads across backend API to return `{ error: string, details?: any }` and mapped status `422` specifically for state machine rule violations.

### 3. Database Query Efficiency
- **Finding:** Ticket list endpoint was performing N+1 queries to fetch user creator/assignee names.
- **Refactoring:** Refactored `GET /api/tickets` to perform SQL `LEFT JOIN` on creator and assignee tables in a single query.

### 4. Input Sanitization
- **Finding:** Title and description inputs permitted leading/trailing whitespace.
- **Refactoring:** Added `.trim()` sanitization in `validation.js` middleware before persisting to SQLite.
