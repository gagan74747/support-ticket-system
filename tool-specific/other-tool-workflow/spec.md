# Feature Specification — Ticket Management & State Machine

## Ticket Entity Schema
- `id`: INTEGER PRIMARY KEY AUTOINCREMENT
- `title`: VARCHAR(200) NOT NULL
- `description`: TEXT NOT NULL
- `priority`: ENUM('Low', 'Medium', 'High', 'Critical') DEFAULT 'Medium'
- `status`: ENUM('Open', 'In Progress', 'Resolved', 'Closed', 'Cancelled') DEFAULT 'Open'
- `assigned_to`: INTEGER NULL REFERENCES users(id)
- `created_by`: INTEGER NOT NULL REFERENCES users(id)
- `created_at`: TIMESTAMP
- `updated_at`: TIMESTAMP

## Status Transition Matrix

| From \ To | Open | In Progress | Resolved | Closed | Cancelled |
|-----------|------|-------------|----------|--------|-----------|
| **Open** | - | ALLOWED | REJECTED | REJECTED | ALLOWED |
| **In Progress** | REJECTED | - | ALLOWED | REJECTED | ALLOWED |
| **Resolved** | REJECTED | REJECTED | - | ALLOWED | REJECTED |
| **Closed** | REJECTED | REJECTED | REJECTED | - | REJECTED |
| **Cancelled** | REJECTED | REJECTED | REJECTED | REJECTED | - |
