const db = require('../src/db/connection');

beforeAll(async () => {
  await db.migrate.latest();
  await db.seed.run();
});

beforeEach(async () => {
  await db.migrate.latest();
  await db.seed.run();
});

afterAll(async () => {
  await db.destroy();
});
