# Testing & Quality Assurance Notes

## Testing Strategy
The test strategy focuses heavily on **API integration tests** and **state machine boundary validation**.

## Automated Test Suites

### 1. State Machine Integration Tests (`server/tests/state-machine.test.js`)
Validates that status transitions strictly comply with business rules:
- ✅ `Open` → `In Progress` (200 OK)
- ✅ `Open` → `Cancelled` (200 OK)
- ✅ `In Progress` → `Resolved` (200 OK)
- ✅ `In Progress` → `Cancelled` (200 OK)
- ✅ `Resolved` → `Closed` (200 OK)
- ❌ `Open` → `Resolved` (422 Unprocessable Entity)
- ❌ `Open` → `Closed` (422 Unprocessable Entity)
- ❌ `Resolved` → `In Progress` (422 Unprocessable Entity)
- ❌ `Closed` → `Open` (422 Unprocessable Entity)
- ❌ `Cancelled` → `In Progress` (422 Unprocessable Entity)

### 2. Tickets CRUD Tests (`server/tests/tickets.test.js`)
- ✅ `GET /api/tickets` lists all tickets
- ✅ Keyword search `?q=login` filters matching titles/descriptions
- ✅ Status filter `?status=Open` filters by status
- ✅ `POST /api/tickets` creates a new ticket defaulting to `Open`
- ✅ Validation rejects ticket creation with empty title or description (400 Bad Request)

### 3. Comments Tests (`server/tests/comments.test.js`)
- ✅ `GET /api/tickets/:id/comments` returns ticket comments with author metadata
- ✅ `POST /api/tickets/:id/comments` appends comment to thread and touches ticket `updated_at`

## Manual Verification Results
- Database persistence verified by stopping node server process and restarting — all tickets and comments remained intact.
- UI state machine buttons dynamically display ONLY allowed next transitions based on current status.
