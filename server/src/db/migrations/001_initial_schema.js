/**
 * Initial database schema migration
 * Creates the core tables: users, tickets, and comments
 */
exports.up = function (knex) {
  return knex.schema
    .createTable('users', (table) => {
      table.increments('id').primary();
      table.string('name', 100).notNullable();
      table.string('email', 150).notNullable().unique();
      table.string('role', 50).notNullable().defaultTo('Agent');
      table.timestamp('created_at').defaultTo(knex.fn.now());
    })
    .createTable('tickets', (table) => {
      table.increments('id').primary();
      table.string('title', 200).notNullable();
      table.text('description').notNullable();
      table
        .enum('priority', ['Low', 'Medium', 'High', 'Critical'])
        .notNullable()
        .defaultTo('Medium');
      table
        .enum('status', ['Open', 'In Progress', 'Resolved', 'Closed', 'Cancelled'])
        .notNullable()
        .defaultTo('Open');
      table.integer('assigned_to').unsigned().references('id').inTable('users').onDelete('SET NULL');
      table.integer('created_by').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.timestamp('created_at').defaultTo(knex.fn.now());
      table.timestamp('updated_at').defaultTo(knex.fn.now());
    })
    .createTable('comments', (table) => {
      table.increments('id').primary();
      table.integer('ticket_id').unsigned().notNullable().references('id').inTable('tickets').onDelete('CASCADE');
      table.text('message').notNullable();
      table.integer('created_by').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.timestamp('created_at').defaultTo(knex.fn.now());
    });
};

exports.down = function (knex) {
  return knex.schema
    .dropTableIfExists('comments')
    .dropTableIfExists('tickets')
    .dropTableIfExists('users');
};
