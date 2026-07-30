# Project Context — Support Ticket Management System

## Project Goal
Build a robust support ticket management system to demonstrate AI-assisted full-stack engineering workflow across requirement analysis, planning, implementation, state machine enforcement, testing, debugging, and reflection.

## System Boundaries
- **Frontend:** React 18 with Vite, Lucide-React icons, custom CSS variables dark glassmorphism styling.
- **Backend:** Node.js, Express, Knex.js, SQLite (`better-sqlite3`).
- **Database:** Local file SQLite (`server/data/tickets.db`).
- **Testing:** Jest + Supertest integration tests for backend API & state machine rules.

## Core Rules
1. Status transition rules are strictly enforced on backend (`422` error for invalid moves).
2. All data persists to SQLite.
3. Search and filter must operate cleanly across titles, descriptions, and statuses.
