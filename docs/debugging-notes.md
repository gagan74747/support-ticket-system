# Debugging & Troubleshooting Log

This document records technical issues encountered during development and how they were resolved.

---

## Issue 1: SQLite Foreign Key Constraints on Seed Teardown

**Symptom:** `npm run db:reset` threw `SQLiteError: FOREIGN KEY constraint failed` when re-running migrations or seeds.  
**Root Cause:** Knex seed file attempted to clear the `users` table before deleting child records in `tickets` and `comments`.  
**Resolution:** Reordered table deletion in `server/src/db/seeds/001_seed_data.js`:
```js
await knex('comments').del();
await knex('tickets').del();
await knex('users').del();
```

---

## Issue 2: Jest Async Open Handles

**Symptom:** Running `npm test` left Jest hanging after tests finished executing.  
**Root Cause:** SQLite database connection opened by Knex remained active after test suite completion.  
**Resolution:** Created `server/tests/setup.js` with an `afterAll` hook to explicitly close the Knex connection pool (`await db.destroy()`) and added `--forceExit --detectOpenHandles` flags to `npm test`.

---

## Issue 3: Express Route Precedence for Ticket Comments

**Symptom:** `POST /api/tickets/1/comments` was hitting the `GET /api/tickets/:id` catch-all route instead of comment router.  
**Resolution:** Configured Express router with `mergeParams: true` in `server/src/routes/comments.js` and mounted nested routes cleanly in `app.js`.
