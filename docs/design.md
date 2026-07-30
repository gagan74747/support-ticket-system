# System Architecture & Design Specification

## System Architecture

```
+-------------------------------------------------------+
|                    React Frontend                     |
|  (Vite + Glassmorphism UI + Custom Dark Design System)|
+-------------------------------------------------------+
                           |  HTTP / REST
                           v
+-------------------------------------------------------+
|                    Node.js + Express                  |
|  - Status State Machine Engine                        |
|  - Validation Middleware                              |
|  - RESTful API Controllers                            |
+-------------------------------------------------------+
                           |  Knex.js ORM Query Builder
                           v
+-------------------------------------------------------+
|                  SQLite Database File                 |
|               (server/data/tickets.db)                |
+-------------------------------------------------------+
```

## Key Architectural Decisions

1. **SQLite Database Choice**
   - File-based SQLite (`better-sqlite3`) provides lightweight persistence with zero setup burden for code reviewers.
   - Knex.js migrations manage schema DDL reproducibly.
   - Knex.js seeds populate mock data instantly on `npm run db:setup`.

2. **Decoupled State Machine Logic (`server/src/models/statusMachine.js`)**
   - The status state machine logic is encapsulated in a pure JavaScript module.
   - Both backend API controllers and frontend helper functions consume this definition to maintain strict consistency.

3. **RESTful Endpoint Design**
   - `GET /api/tickets`: Search & filter tickets with SQL `LIKE` queries.
   - `GET /api/tickets/:id`: Returns ticket metadata, comment thread, and `validNextStatuses` array.
   - `POST /api/tickets`: Creates a ticket (always defaults to `Open`).
   - `PUT /api/tickets/:id`: Updates basic fields.
   - `PATCH /api/tickets/:id/status`: Validates status against state machine rules before executing update.
   - `POST /api/tickets/:id/comments`: Appends comment to ticket thread.
