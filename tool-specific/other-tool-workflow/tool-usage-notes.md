# Tool Usage Notes — Claude 3.7 / Antigravity Assistant

## Context Management
Context was maintained across development steps by establishing clear Markdown specification artifacts before requesting code generation.

## Traceability
Every generated route, migration, and component maps directly back to explicit user stories in `tasks.md` and acceptance criteria in `acceptance-criteria.md`.

## Quality Enforcement
AI-generated code was vetted against Jest integration tests (`npm test`) before approving for inclusion in the codebase.
