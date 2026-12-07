-- What this file does: Creates the account table. Why we need it: Signup needs a safe place for unique email addresses and password hashes. How it connects: server/db.js connects Express to the PostgreSQL database.
CREATE TABLE IF NOT EXISTS users (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
