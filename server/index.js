// What this file does: Starts the secure Express API and session store. Why we need it: Browser requests need one trusted server for authentication. How it connects: db.js, auth.js, and schema.sql provide the database and account features.
import 'dotenv/config'
import { fileURLToPath } from 'node:url'
import express from 'express'
import session from 'express-session'
import connectPgSimple from 'connect-pg-simple'
import cors from 'cors'
import helmet from 'helmet'
import { pool } from './db.js'
import { authRouter, requireCsrf } from './auth.js'
import { learningRouter, requireLogin } from './learning.js'

const app = express()
const PgSession = connectPgSimple(session)
const port = Number(process.env.PORT || 4000)
const production = process.env.NODE_ENV === 'production'
const cookieName = process.env.SESSION_COOKIE_NAME || 'devnotes.sid'

if (!process.env.DATABASE_URL || !process.env.SESSION_SECRET || !process.env.WEB_ORIGIN) throw new Error('DATABASE_URL, SESSION_SECRET, and WEB_ORIGIN are required.')
if (process.env.SESSION_SECRET.length < 32) throw new Error('SESSION_SECRET must contain at least 32 characters.')
if (production && process.env.TRUST_PROXY === '1') app.set('trust proxy', 1)
app.disable('x-powered-by')
app.use(helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'self'"], baseUri: ["'self'"], connectSrc: ["'self'"], fontSrc: ["'self'", 'data:', "https://fonts.gstatic.com"], formAction: ["'self'"], frameAncestors: ["'none'"], imgSrc: ["'self'", 'data:'], objectSrc: ["'none'"], scriptSrc: ["'self'", "'sha256-3yBUcccJD0RgRYYXeU2ZA0tRX8lm54srPVP3dr4YLgw='"], styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"] } } }))
app.use(cors({ origin: process.env.WEB_ORIGIN, credentials: true, methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], allowedHeaders: ['Content-Type', 'X-CSRF-Token'] }))
// 128 KB supports the note limit (20,000 characters) while keeping request bodies bounded.
app.use(express.json({ limit: '128kb', type: 'application/json' }))
app.use(session({
  name: cookieName,
  store: new PgSession({ pool, tableName: 'session', createTableIfMissing: true, pruneSessionInterval: 15 * 60 }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, secure: production, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 * 7, path: '/' },
}))
app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))
app.use('/api/auth', authRouter)
app.use('/api/learning', requireLogin, requireCsrf, learningRouter)
// In production the same Express origin serves the built frontend, so its CSP headers protect both pages and API responses.
if (production) {
  const clientFolder = fileURLToPath(new URL('../dist/', import.meta.url))
  app.use(express.static(clientFolder, { index: false, maxAge: '1h' }))
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api/') && req.accepts('html')) return res.sendFile(fileURLToPath(new URL('../dist/index.html', import.meta.url)))
    next()
  })
}
app.use((error, _req, res, _next) => {
  // Keep detailed failures in server logs only. Never log request bodies or passwords.
  console.error('Request failed with code:', error.code || 'UNKNOWN')
  res.status(500).json({ error: 'The server could not complete this request.' })
})

// Input: configured port and database pool. Output: listening API. Failure: a startup error is printed and the process exits.
const server = app.listen(port, () => console.log(`DevNotes API listening on port ${port}`))
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(async () => { await pool.end(); process.exit(0) }))
