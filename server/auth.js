// What this file does: Handles signup, login, logout, and the signed-in user check. Why we need it: These routes create and use accounts without exposing passwords or trusting browser identity claims. How it connects: index.js adds the session, CSRF, and rate-limit middleware before these routes.
import { randomBytes, timingSafeEqual } from 'node:crypto'
import argon2 from 'argon2'
import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { slowDown } from 'express-slow-down'
import { pool } from './db.js'
import { loginSchema, signupSchema } from './validate.js'

export const authRouter = Router()
const argonOptions = { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 }
const loginLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: 'Too many attempts. Please try again later.' } })
const signupLimit = rateLimit({ windowMs: 60 * 60 * 1000, limit: 5, standardHeaders: 'draft-8', legacyHeaders: false, message: { error: 'Too many attempts. Please try again later.' } })
const loginSlowdown = slowDown({ windowMs: 15 * 60 * 1000, delayAfter: 3, delayMs: (hits) => Math.min((hits - 3) * 500, 5000) })

function peppered(password) { return `${password}${process.env.PASSWORD_PEPPER ?? ''}` }
const dummyPasswordHash = process.env.DUMMY_PASSWORD_HASH || await argon2.hash(peppered('not-a-real-user-password'), argonOptions)
function createCsrfToken() { return randomBytes(32).toString('base64url') }
function safeTokenMatch(expected, actual) {
  if (typeof expected !== 'string' || typeof actual !== 'string') return false
  const left = Buffer.from(expected); const right = Buffer.from(actual)
  return left.length === right.length && timingSafeEqual(left, right)
}
function regenerateSession(req) { return new Promise((resolve, reject) => req.session.regenerate((error) => error ? reject(error) : resolve())) }
function saveSession(req) { return new Promise((resolve, reject) => req.session.save((error) => error ? reject(error) : resolve())) }

// Input: session and the CSRF header. Output: allows this request only when origin and token are valid. Failure: returns 403 for missing or mismatched protection.
export function requireCsrf(req, res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next()
  const origin = req.get('origin')
  const expectedOrigin = process.env.WEB_ORIGIN
  const originMatches = origin === expectedOrigin
  if (!originMatches || !safeTokenMatch(req.session.csrfToken, req.get('x-csrf-token'))) return res.status(403).json({ error: 'Request could not be verified. Refresh and try again.' })
  next()
}

// Input: no body. Output: a CSRF token for same-origin state changes. Failure: session-store errors are handled by Express.
authRouter.get('/csrf', (req, res) => {
  req.session.csrfToken ??= createCsrfToken()
  res.set('Cache-Control', 'no-store').json({ csrfToken: req.session.csrfToken })
})

// Input: name, email, password. Output: a new account and signed-in session. Failure: invalid input is 400; duplicate or unavailable signup gets a generic message.
authRouter.post('/signup', signupLimit, requireCsrf, async (req, res, next) => {
  const parsed = signupSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Please check your name, email, and password. Passwords must be 10 to 128 characters and not very common.' })
  try {
    const hash = await argon2.hash(peppered(parsed.data.password), argonOptions)
    const result = await pool.query('INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING RETURNING id, name, email', [parsed.data.name, parsed.data.email, hash])
    if (!result.rowCount) return res.status(400).json({ error: 'Account could not be created. Check your details or try signing in.' })
    await regenerateSession(req)
    req.session.userId = result.rows[0].id
    req.session.csrfToken = createCsrfToken()
    await saveSession(req)
    res.status(201).json({ user: result.rows[0] })
  } catch (error) { next(error) }
})

// Input: email and password. Output: generic success or generic invalid-credentials response. Failure: never reveals whether an email exists.
authRouter.post('/login', loginLimit, loginSlowdown, requireCsrf, async (req, res, next) => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid email or password' })
  try {
    const result = await pool.query('SELECT id, name, email, password_hash FROM users WHERE email = $1', [parsed.data.email])
    const hash = result.rows[0]?.password_hash ?? dummyPasswordHash
    let valid = false
    if (hash) { try { valid = await argon2.verify(hash, peppered(parsed.data.password)) } catch { valid = false } }
    if (!result.rows[0] || !valid) return res.status(401).json({ error: 'Invalid email or password' })
    await regenerateSession(req)
    req.session.userId = result.rows[0].id
    req.session.csrfToken = createCsrfToken()
    await saveSession(req)
    res.json({ user: { id: result.rows[0].id, name: result.rows[0].name, email: result.rows[0].email } })
  } catch (error) { next(error) }
})

// Input: valid session and CSRF header. Output: session destroyed in PostgreSQL and cookie cleared. Failure: reports a server error when the store cannot destroy it.
authRouter.post('/logout', requireCsrf, (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error)
    res.clearCookie(process.env.SESSION_COOKIE_NAME || 'devnotes.sid', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/' })
    res.status(204).end()
  })
})

// Input: a valid session. Output: minimal public profile data. Failure: 401 when there is no active account session.
authRouter.get('/me', async (req, res, next) => {
  if (!req.session.userId) return res.status(401).json({ error: 'Not signed in' })
  try {
    const result = await pool.query('SELECT id, name, email FROM users WHERE id = $1', [req.session.userId])
    if (!result.rows[0]) return res.status(401).json({ error: 'Not signed in' })
    res.json({ user: result.rows[0] })
  } catch (error) { next(error) }
})
