# Acceptance Criteria Verification Matrix

| Requirement | Criteria | Status | Verification Method |
|-------------|----------|--------|---------------------|
| **Create Ticket** | User can submit title, description, priority | PASS | UI & API POST `/api/tickets` |
| **List Tickets** | View all tickets from SQLite database | PASS | UI & API GET `/api/tickets` |
| **Ticket Detail** | View ticket details + comment thread | PASS | UI & API GET `/api/tickets/:id` |
| **Update Ticket** | Edit fields and reassign user | PASS | UI & API PUT `/api/tickets/:id` |
| **Comments** | Append comments to ticket thread | PASS | UI & API POST `/api/tickets/:id/comments` |
| **State Machine** | Valid transitions succeed, invalid fail with 422 | PASS | Automated Supertest Integration Tests |
| **Search & Filter**| Search keyword & filter by status/priority | PASS | API SQL queries & React UI state |
| **Persistence** | Data remains intact after process restart | PASS | SQLite DB file `tickets.db` |
