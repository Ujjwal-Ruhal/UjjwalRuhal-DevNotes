// What this file does: Creates the PostgreSQL connection pool. Why we need it: The API stores accounts and sessions in PostgreSQL. How it connects: routes and session middleware use this shared pool.
import pg from 'pg'
const { Pool } = pg

// Input: DATABASE_URL from the environment. Output: a pool that reuses database connections. Failure: bad credentials or a stopped database reject queries and are logged by the route handler.
export const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: true } : undefined })
