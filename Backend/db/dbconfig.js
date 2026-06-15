const { Pool } = require("pg");
require("dotenv").config();

// Most hosted Postgres providers (Neon, Supabase, Render, Aiven, Railway...)
// require SSL. We enable it by default and allow opting out for a local DB
// via DB_SSL=false.
const useSSL = process.env.DB_SSL
  ? process.env.DB_SSL === "true"
  : process.env.NODE_ENV !== "local";

const sslConfig = useSSL ? { rejectUnauthorized: false } : false;

// Two ways to connect:
// 1. A single connection string in DATABASE_URL (recommended for remote DBs)
// 2. Individual DB_* variables
const dbconnect = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: sslConfig,
      max: 10,
    })
  : new Pool({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT || 5432,
      ssl: sslConfig,
      max: 10,
    });

// Test connection on startup
dbconnect
  .query("SELECT 1")
  .then(() => console.log("✅ PostgreSQL connected successfully!"))
  .catch((err) => console.error("❌ DB connection failed:", err.message));

module.exports = dbconnect;
