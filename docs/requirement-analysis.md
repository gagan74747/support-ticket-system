# Requirement Analysis

## Overview
The goal of this assignment is to build a full-stack Support Ticket Management System that allows internal users to create, view, update, comment on, and transition support tickets through a enforced status state machine.

## Core Entities & Fields
1. **User (Seeded only)**
   - `id`: integer primary key
   - `name`: string
   - `email`: string (unique)
   - `role`: string ('Admin', 'Developer', 'Agent', 'QA', 'Manager')

2. **Ticket**
   - `id`: integer primary key
   - `title`: string (required, max 200 chars)
   - `description`: text (required)
   - `priority`: enum ('Low', 'Medium', 'High', 'Critical')
   - `status`: enum ('Open', 'In Progress', 'Resolved', 'Closed', 'Cancelled')
   - `assigned_to`: foreign key to users (nullable)
   - `created_by`: foreign key to users (required)
   - `created_at`: timestamp
   - `updated_at`: timestamp

3. **Comment**
   - `id`: integer primary key
   - `ticket_id`: foreign key to tickets
   - `message`: text (required)
   - `created_by`: foreign key to users
   - `created_at`: timestamp

## State Machine Rules
The signature judgment piece of the assignment:
- `Open` -> `In Progress`
- `In Progress` -> `Resolved`
- `Resolved` -> `Closed`
- `Open` -> `Cancelled`
- `In Progress` -> `Cancelled`
- **Invalid transitions** (e.g. `Open -> Resolved`, `Resolved -> In Progress`, `Closed -> anything`) MUST be rejected by the backend API with a `422 Unprocessable Entity` status code and handled cleanly in the UI.

## Acceptance Criteria
1. User can create ticket via UI with title, description, priority, and optional assignee.
2. User can view all tickets from SQLite database with status and priority badges.
3. User can open detail view for any ticket.
4. User can edit ticket title, description, priority, and reassignment.
5. User can add comments to a ticket thread.
6. Status transitions enforce the state machine rules strictly.
7. Keyword search filters tickets by title/description.
8. Status filter narrows down tickets by selected status.
9. Data survives backend server restarts (SQLite database persistence).
10. Input validation prevents invalid or empty fields.
