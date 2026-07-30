/**
 * Seed data — creates 5 users with different roles
 * Users are seeded only (no user-management UI required per spec)
 */
exports.seed = async function (knex) {
  // Clear existing data safely if tables exist
  const hasComments = await knex.schema.hasTable('comments');
  if (hasComments) await knex('comments').del();

  const hasTickets = await knex.schema.hasTable('tickets');
  if (hasTickets) await knex('tickets').del();

  const hasUsers = await knex.schema.hasTable('users');
  if (hasUsers) await knex('users').del();

  // Insert seed users
  await knex('users').insert([
    { id: 1, name: 'Gagan Singh', email: 'gagan@example.com', role: 'Admin' },
    { id: 2, name: 'Priya Sharma', email: 'priya@example.com', role: 'Developer' },
    { id: 3, name: 'Rahul Verma', email: 'rahul@example.com', role: 'Agent' },
    { id: 4, name: 'Anita Kumar', email: 'anita@example.com', role: 'QA' },
    { id: 5, name: 'Vikram Patel', email: 'vikram@example.com', role: 'Manager' }
  ]);

  // Insert sample tickets
  await knex('tickets').insert([
    {
      id: 1,
      title: 'Login page not loading on mobile devices',
      description: 'Users report that the login page fails to render on iOS Safari and Android Chrome. The page shows a blank white screen with no error messages in the console.',
      priority: 'High',
      status: 'Open',
      assigned_to: 2,
      created_by: 1,
      created_at: new Date('2026-07-28T09:00:00').toISOString(),
      updated_at: new Date('2026-07-28T09:00:00').toISOString()
    },
    {
      id: 2,
      title: 'Database connection timeout during peak hours',
      description: 'The application experiences intermittent database connection timeouts between 2-4 PM IST. Error logs show "connection pool exhausted" messages.',
      priority: 'Critical',
      status: 'In Progress',
      assigned_to: 2,
      created_by: 3,
      created_at: new Date('2026-07-27T14:30:00').toISOString(),
      updated_at: new Date('2026-07-28T10:15:00').toISOString()
    },
    {
      id: 3,
      title: 'Add dark mode support to dashboard',
      description: 'Feature request to implement dark mode toggle on the main dashboard. Should respect system preferences and persist user choice.',
      priority: 'Low',
      status: 'Open',
      assigned_to: null,
      created_by: 5,
      created_at: new Date('2026-07-29T11:00:00').toISOString(),
      updated_at: new Date('2026-07-29T11:00:00').toISOString()
    },
    {
      id: 4,
      title: 'Export report generates incorrect totals',
      description: 'The monthly export report miscalculates totals when filtering by date range. The sum appears to double-count entries from the boundary dates.',
      priority: 'Medium',
      status: 'Resolved',
      assigned_to: 4,
      created_by: 3,
      created_at: new Date('2026-07-25T16:00:00').toISOString(),
      updated_at: new Date('2026-07-29T09:30:00').toISOString()
    },
    {
      id: 5,
      title: 'Update API documentation for v2 endpoints',
      description: 'Several v2 API endpoints are missing from the documentation. Need to add request/response schemas and example payloads for all new endpoints.',
      priority: 'Medium',
      status: 'Closed',
      assigned_to: 2,
      created_by: 5,
      created_at: new Date('2026-07-20T08:00:00').toISOString(),
      updated_at: new Date('2026-07-26T17:00:00').toISOString()
    }
  ]);

  // Insert sample comments
  await knex('comments').insert([
    {
      id: 1,
      ticket_id: 1,
      message: 'I can reproduce this on iOS 17.5 Safari. The viewport meta tag might be missing.',
      created_by: 2,
      created_at: new Date('2026-07-28T10:30:00').toISOString()
    },
    {
      id: 2,
      ticket_id: 1,
      message: 'Confirmed — adding the viewport meta tag fixes the rendering. Will push the fix today.',
      created_by: 2,
      created_at: new Date('2026-07-28T14:00:00').toISOString()
    },
    {
      id: 3,
      ticket_id: 2,
      message: 'Increased the connection pool size from 10 to 25. Monitoring the impact.',
      created_by: 2,
      created_at: new Date('2026-07-28T11:00:00').toISOString()
    },
    {
      id: 4,
      ticket_id: 4,
      message: 'Root cause identified: the SQL query was using >= and <= on dates causing inclusive counting on both boundaries.',
      created_by: 4,
      created_at: new Date('2026-07-28T15:00:00').toISOString()
    },
    {
      id: 5,
      ticket_id: 4,
      message: 'Fix deployed and verified in staging. Totals now match expected values.',
      created_by: 4,
      created_at: new Date('2026-07-29T09:30:00').toISOString()
    }
  ]);
};
