# Self Reflection & Growth Insights

## Key Learnings & Engineering Judgment
This exercise demonstrated how AI tools can be used not just as code syntax generators, but as architectural partners across requirement breakdown, state machine design, automated integration testing, and documentation.

### What Worked Well
1. **Spec-Driven Prompts:** Structuring requirements into `spec.md` and `tasks.md` prior to code generation resulted in clean code on the first attempt with minimal manual edits.
2. **State Machine Isolation:** Keeping status transition rules isolated in `statusMachine.js` enabled seamless integration test coverage and crisp UI control logic.
3. **Zero-Config Persistence:** SQLite provided a reliable, local persistent storage solution that requires zero configuration for code reviewers.

### What I Would Improve Next
1. **Pagination & Advanced Sorting:** Add backend pagination (`?page=1&limit=10`) for handling scaling ticket datasets.
2. **WebSocket Real-Time Updates:** Integrate WebSockets (Socket.io) to instantly push comment additions and status changes to active browser clients.
3. **Role-Based API Authorization:** Expand mock user roles into full JWT authentication with role-based access control (e.g. only Admins/Managers can cancel tickets).
