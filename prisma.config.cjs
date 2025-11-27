/* prisma.config.cjs - guaranteed fallback for Prisma CLI */
require('dotenv').config();

module.exports = {
  // location of your schema (relative to project root)
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: process.env.DATABASE_URL,
    // shadowDatabaseUrl: process.env.SHADOW_DATABASE_URL, // uncomment if you add a shadow DB
  },
};
