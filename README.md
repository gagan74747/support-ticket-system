# Support Ticket Management System

> **JS Competency Exercise — Full-Stack Mini Project (Backend-Heavy)**  
> **Author:** Gagan Singh  
> **Date:** July 31, 2026  

---

## 🌟 Quick Overview

A modern, full-stack **Support Ticket Management System** built with **React (Vite)**, **Node.js (Express)**, and **SQLite (`better-sqlite3` + Knex.js)**. 

Features a **strict status state machine**, **keyword search & filtering**, **comment threads**, **SQLite zero-config persistence**, and automated **Jest + Supertest integration tests**.

---

## 🚀 Quick Start (Local Setup)

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 2. Installation & Setup
Run the single setup command from the project root:

```bash
# Clone the repository (if applicable) and enter directory
cd support-ticket-system

# Install dependencies, run DB migrations, and seed initial data
npm run setup
```

### 3. Run Development Servers
Start both backend API (`http://localhost:5000`) and frontend app (`http://localhost:3000`) concurrently:

```bash
npm run dev
```

Open your browser at **`http://localhost:3000`** to view the interactive application!

---

## 🧪 Running Automated Tests

Run backend API & status state machine integration tests:

```bash
npm test
```

### What Tests Cover:
- **State Machine Integration Tests (`server/tests/state-machine.test.js`)**: Proves all valid transitions succeed (`Open -> In Progress -> Resolved -> Closed`, cancellation paths) and invalid transitions are rejected with `HTTP 422 Unprocessable Entity`.
- **Tickets CRUD & Validation Tests (`server/tests/tickets.test.js`)**: Verifies list, search, filter, creation, and editing endpoints.
- **Comments Tests (`server/tests/comments.test.js`)**: Tests comment thread creation and listing.

---

## 🗄️ Database Architecture (SQLite)

- **Database Engine:** SQLite (file-based in `server/data/tickets.db`)
- **Zero External Dependencies:** No PostgreSQL, MySQL, or Docker container installation required.
- **Persistence:** Data survives server process restarts.

### Database Utility Commands:

```bash
# Re-run migrations
cd server && npm run db:migrate

# Re-run seed data
cd server && npm run db:seed

# Reset database to fresh seed state
cd server && npm run db:reset
```

---

## ⚙️ Status State Machine Rules

The state machine strictly enforces allowed ticket status transitions:

```
[Open] ----------> [In Progress] ----------> [Resolved] ----------> [Closed]
  |                     |
  +------> [Cancelled] -+
```

| Current Status | Allowed Next Statuses | Terminal? |
|----------------|------------------------|-----------|
| **Open** | `In Progress`, `Cancelled` | No |
| **In Progress** | `Resolved`, `Cancelled` | No |
| **Resolved** | `Closed` | No |
| **Closed** | *None* | **Yes** |
| **Cancelled** | *None* | **Yes** |

Invalid transition attempts return an explicit `422 Unprocessable Entity` response payload from the backend API.

---

## 📁 Repository Structure

```
support-ticket-system/
├── client/                          # React 18 Frontend (Vite)
│   ├── src/
│   │   ├── components/              # Glassmorphic UI Components
│   │   ├── pages/                   # Dashboard, List, Detail, Create
│   │   ├── services/api.js          # REST API Service
│   │   └── index.css                # Dark-mode CSS design system
├── server/                          # Node.js + Express Backend
│   ├── src/
│   │   ├── db/                      # Knex migrations & seed files
│   │   ├── middleware/              # Validation & error handling
│   │   ├── models/statusMachine.js  # Pure state machine engine
│   │   └── routes/                  # REST API controllers
│   └── data/tickets.db              # Persistent SQLite Database
├── tests/                           # Integration test suites
├── docs/                            # Lifecycle Artifacts & Part A Doc
│   ├── tool-workflow.md             # ★ Part A Submission Document
│   ├── requirement-analysis.md      # Requirement breakdown
│   ├── design.md                    # Architecture specification
│   ├── prompt-history.md            # AI prompt & iteration logs
│   ├── testing-notes.md             # QA & test strategy
│   ├── debugging-notes.md           # Troubleshooting log
│   ├── code-review.md               # Audit & refactoring notes
│   ├── reflection.md                # Self-reflection & growth
│   └── pr-description.md            # PR description
└── tool-specific/                   # Tool artifacts
```

---

## 📋 Documentation Quick Links

- [Part A: AI Tool Workflow Submission](file:///home/gagan/support-ticket-system/docs/tool-workflow.md)
- [Requirement Analysis](file:///home/gagan/support-ticket-system/docs/requirement-analysis.md)
- [Architecture & Design](file:///home/gagan/support-ticket-system/docs/design.md)
- [Prompt History](file:///home/gagan/support-ticket-system/docs/prompt-history.md)
- [Testing Notes](file:///home/gagan/support-ticket-system/docs/testing-notes.md)
- [Debugging Notes](file:///home/gagan/support-ticket-system/docs/debugging-notes.md)
- [Code Review](file:///home/gagan/support-ticket-system/docs/code-review.md)
- [Self Reflection](file:///home/gagan/support-ticket-system/docs/reflection.md)
