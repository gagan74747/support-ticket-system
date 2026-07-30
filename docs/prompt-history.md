# AI Prompt & Refinement History

This document records key AI interactions, prompts, iterations, and corrections made during the development lifecycle.

---

## Session 1: Requirements Breakdown & Schema Design

### Prompt 1.1: Project Setup & Architecture
> **User Prompt:** "Review the assignment specifications for the Backend-Heavy Support Ticket Management System. Outline the project structure and database schema for Node.js, Express, SQLite, and React."
> **AI Output:** Proposed 3 tables (`users`, `tickets`, `comments`), Knex.js migrations, and state machine validation logic.
> **Human Refinement:** Ensured SQLite file path is stored in `./data/tickets.db` and added `validNextStatuses` return property in `GET /api/tickets/:id` for seamless UI button rendering.

---

## Session 2: State Machine & Backend Implementation

### Prompt 2.1: State Machine Logic
> **User Prompt:** "Write a dedicated JS module for the ticket status state machine enforcing: Open -> In Progress -> Resolved -> Closed, Open/In Progress -> Cancelled. Include helper functions to validate transitions and fetch allowed next statuses."
> **AI Output:** Created `server/src/models/statusMachine.js` with `isValidTransition` and `getValidTransitions`.

### Prompt 2.2: Status PATCH Endpoint
> **User Prompt:** "Implement `PATCH /api/tickets/:id/status` endpoint in Express that validates the transition against the status machine and returns HTTP 422 with descriptive details if invalid."
> **AI Output:** Generated route controller with 422 error response structure containing current status, attempted status, and allowed next transitions.

---

## Session 3: Automated Testing & Validation

### Prompt 3.1: Integration Test Suite
> **User Prompt:** "Write a Supertest + Jest integration test suite in `server/tests/state-machine.test.js` testing every valid transition and verifying that all invalid transitions (e.g. Open -> Resolved, Closed -> Open) return 422."
> **AI Output:** Created 10 test cases covering valid state movements and illegal transitions.
> **Verification:** All tests passed with 100% state machine coverage.

---

## Session 4: Frontend Development & UI Design

### Prompt 4.1: Dark Mode Glassmorphic UI
> **User Prompt:** "Build a modern React frontend using Vite with a dark glassmorphic design system. Include Dashboard metrics, Ticket List with search/filter, Ticket Detail view with state machine buttons, and Create Ticket form."
> **AI Output:** Created `index.css` variables, component hierarchy (`StatusBadge`, `PriorityBadge`, `Sidebar`, `Toast`), and page views.
