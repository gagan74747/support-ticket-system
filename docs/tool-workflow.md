# Part A: AI Workflow Foundation

**Participant Name:** Gagan Singh  
**Competency:** JS / Full-Stack  
**Primary AI Tool Used:** Claude 3.7 Sonnet / Antigravity AI Assistant  
**Date:** July 31, 2026  

---

## 1. Primary AI Tool Used
My primary AI tool for this exercise was **Claude 3.7 Sonnet (via Antigravity Agentic IDE)**. It served as a pair-programming partner across the full software development lifecycle — from requirement decomposition to unit test creation, database architecture, and final reflection.

---

## 2. How Project Context was Provided to the Tool
To ensure high-precision code and avoid hallucinations, project context was structured into explicit documentation prior to code generation:
- **System Instructions & Boundaries:** Defined tech stack constraints (Node.js + Express, SQLite via Knex/better-sqlite3, React 18 with Vite, CSS variables dark mode).
- **Domain Entities & Data Schemas:** Documented `users`, `tickets`, and `comments` schemas explicitly in `docs/design.md` before generating database migrations.
- **State Machine Specification:** Outlined allowed status transitions (`Open -> In Progress -> Resolved -> Closed`, `Open/In Progress -> Cancelled`) in `docs/spec.md`.

---

## 3. How AI was Used for Requirement Analysis
- **User Story Breakdown:** Fed raw assignment requirements into the tool to decompose ambiguous specifications into granular developer tasks (`docs/tasks.md`).
- **Edge Case Identification:** Used AI to uncover implicit domain rules (e.g., preventing comment creation on deleted tickets, ensuring terminal statuses `Closed` and `Cancelled` reject further transitions).

---

## 4. How AI was Used for Planning and Design
- **Architecture Specification:** Partnered with AI to design a clean, modular full-stack structure featuring separate `/client`, `/server`, `/tests`, and `/docs` directories.
- **State Machine Design:** Designed `server/src/models/statusMachine.js` with pure helper functions (`isValidTransition`, `getValidTransitions`) that can be re-used across both API middleware and frontend UI controls.

---

## 5. How AI was Used for Code Generation
- **Iterative Generation:** Generated backend API routes first, verified endpoint structures, and subsequently constructed frontend React pages matching API payloads.
- **Strict Linting & Pattern Adherence:** Enforced standard JS Promises, async/await, proper HTTP status codes (200, 201, 400, 404, 422 for invalid state transitions), and error handling middleware.

---

## 6. How AI-Generated Code was Validated
- **Automated Integration Tests:** Ran Jest + Supertest suites (`npm test`) on an in-memory SQLite database to validate API endpoints and state machine rules.
- **Manual Runtime Testing:** Launched the application locally via `npm run dev` to verify interactive components, filter logic, and status transition behavior in the browser.

---

## 7. How AI was Used for Testing
- **Test Matrix Generation:** Asked AI to formulate a exhaustive matrix of state machine transition tests covering all valid pairs and all invalid pairs.
- **Supertest Endpoint Tests:** Generated integration test suites in `server/tests/state-machine.test.js` to ensure invalid transitions explicitly return `422 Unprocessable Entity`.

---

## 8. How AI was Used for Debugging
- **Log Diagnosis:** Fed exact runtime stack traces and database constraint errors back into the AI assistant to pinpoint root causes without guessing.
- **Foreign Key Cascade Verification:** Used AI to diagnose SQLite foreign key constraint failures during table migration teardowns.

---

## 9. How AI was Used for Code Review
- **Refactoring & Polish:** Prompted AI to audit generated routes for security concerns (preventing SQL injection via Knex query builder parameters, stripping non-whitelisted fields).
- **Accessibility & UX Check:** Reviewed frontend components for loading states, error boundary messaging, and responsive layout scaling.

---

## 10. Information Avoided Sharing Unnecessarily with AI
- **No Production Credentials or Secrets:** Strictly avoided committing or passing API keys, database credentials, or real user emails. All seed data uses mock emails (`gagan@example.com`).
- **Environment Isolation:** Used `.env.example` templates and kept SQLite files (`tickets.db`) in `.gitignore`.

---

## 11. Reusing This Workflow in Real Projects
- **Reusable Spec Templates:** The prompt structure and specification files (`project-context.md`, `spec.md`, `tasks.md`) serve as standard blueprints for feature delivery in real team sprints.
- **Automated Quality Gates:** Combining spec-driven AI prompts with mandatory integration test suites ensures high delivery velocity without sacrificing code quality or architecture integrity.
