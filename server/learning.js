// What this file does: Stores and returns private notes, progress, bookmarks, and dashboard data. Why we need it: Learners need their saved data to follow their own account between visits. How it connects: index.js mounts this router behind requireLogin and CSRF middleware.
import { Router } from 'express'
import { z } from 'zod'
import { pool } from './db.js'

export const learningRouter = Router()
const topicIdSchema = z.string().min(1).max(120).regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
const noteSchema = z.object({ body: z.string().min(1).max(20000) }).strict()
const completedSchema = z.object({ completed: z.boolean() }).strict()
const bookmarkSchema = z.object({ saved: z.boolean() }).strict()
const visitSchema = z.object({ topicId: topicIdSchema }).strict()

function validTopic(req, res) {
  const parsed = topicIdSchema.safeParse(req.params.topicId)
  if (!parsed.success) { res.status(400).json({ error: 'Invalid topic.' }); return null }
  return parsed.data
}

// Input: request session. Output: no response when signed in; otherwise a 401 response. User identity always comes from the server session.
export function requireLogin(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ error: 'Sign in to use your private learning space.' })
  next()
}

// Input: authenticated session. Output: saved topic IDs and most recently opened topic ID. Failure: DB errors go to Express error handling.
learningRouter.get('/state', async (req, res, next) => {
  try {
    const [progressResult, bookmarkResult, lastResult] = await Promise.all([
      pool.query('SELECT topic_id FROM topic_progress WHERE user_id = $1 AND completed = TRUE', [req.session.userId]),
      pool.query('SELECT topic_id FROM bookmarks WHERE user_id = $1', [req.session.userId]),
      pool.query('SELECT topic_id FROM topic_progress WHERE user_id = $1 AND last_visited_at IS NOT NULL ORDER BY last_visited_at DESC LIMIT 1', [req.session.userId]),
    ])
    res.json({ completed: progressResult.rows.map((row) => row.topic_id), bookmarks: bookmarkResult.rows.map((row) => row.topic_id), lastTopicId: lastResult.rows[0]?.topic_id ?? null })
  } catch (error) { next(error) }
})

// Input: authenticated user. Output: last topic, completed IDs, saved bookmarks, and the five most recently edited notes.
learningRouter.get('/dashboard', async (req, res, next) => {
  try {
    const [progress, bookmarks, lastTopic, notes] = await Promise.all([
      pool.query('SELECT topic_id FROM topic_progress WHERE user_id = $1 AND completed = TRUE', [req.session.userId]),
      pool.query('SELECT topic_id FROM bookmarks WHERE user_id = $1 ORDER BY created_at DESC', [req.session.userId]),
      pool.query('SELECT topic_id FROM topic_progress WHERE user_id = $1 AND last_visited_at IS NOT NULL ORDER BY last_visited_at DESC LIMIT 1', [req.session.userId]),
      pool.query('SELECT topic_id, body, updated_at FROM topic_notes WHERE user_id = $1 ORDER BY updated_at DESC LIMIT 5', [req.session.userId]),
    ])
    res.json({ completed: progress.rows.map((row) => row.topic_id), bookmarks: bookmarks.rows.map((row) => row.topic_id), lastTopicId: lastTopic.rows[0]?.topic_id ?? null, recentNotes: notes.rows })
  } catch (error) { next(error) }
})

// Input: topic ID in the URL and note text in the body. Output: one private note for that topic. Failure: duplicate creates return 409; invalid text returns 400.
learningRouter.post('/topics/:topicId/note', async (req, res, next) => {
  const topicId = validTopic(req, res); const parsed = noteSchema.safeParse(req.body)
  if (!topicId) return
  if (!parsed.success || !parsed.data.body.trim()) return res.status(400).json({ error: 'A note must contain 1 to 20,000 characters.' })
  try {
    const result = await pool.query('INSERT INTO topic_notes (user_id, topic_id, body) VALUES ($1, $2, $3) ON CONFLICT (user_id, topic_id) DO NOTHING RETURNING topic_id, body, created_at, updated_at', [req.session.userId, topicId, parsed.data.body])
    if (!result.rowCount) return res.status(409).json({ error: 'A note already exists for this topic. Edit it instead.' })
    res.status(201).json({ note: result.rows[0] })
  } catch (error) { next(error) }
})

// Input: topic ID and replacement note text. Output: updated note. Failure: returns 404 if the account has no note for this topic.
learningRouter.patch('/topics/:topicId/note', async (req, res, next) => {
  const topicId = validTopic(req, res); const parsed = noteSchema.safeParse(req.body)
  if (!topicId) return
  if (!parsed.success || !parsed.data.body.trim()) return res.status(400).json({ error: 'A note must contain 1 to 20,000 characters.' })
  try {
    const result = await pool.query('UPDATE topic_notes SET body = $3, updated_at = NOW() WHERE user_id = $1 AND topic_id = $2 RETURNING topic_id, body, created_at, updated_at', [req.session.userId, topicId, parsed.data.body])
    if (!result.rowCount) return res.status(404).json({ error: 'Note not found.' })
    res.json({ note: result.rows[0] })
  } catch (error) { next(error) }
})

// Input: topic ID. Output: that account's note or null. Failure: database errors go to Express error handling.
learningRouter.get('/topics/:topicId/note', async (req, res, next) => {
  const topicId = validTopic(req, res); if (!topicId) return
  try {
    const result = await pool.query('SELECT topic_id, body, created_at, updated_at FROM topic_notes WHERE user_id = $1 AND topic_id = $2', [req.session.userId, topicId])
    res.json({ note: result.rows[0] ?? null })
  } catch (error) { next(error) }
})

// Input: topic ID. Output: removes only this account's note. Failure: returns 404 when there was no note to delete.
learningRouter.delete('/topics/:topicId/note', async (req, res, next) => {
  const topicId = validTopic(req, res); if (!topicId) return
  try {
    const result = await pool.query('DELETE FROM topic_notes WHERE user_id = $1 AND topic_id = $2 RETURNING topic_id', [req.session.userId, topicId])
    if (!result.rowCount) return res.status(404).json({ error: 'Note not found.' })
    res.status(204).end()
  } catch (error) { next(error) }
})

// Input: topic ID and true/false. Output: saved completion state. Failure: bad state returns 400.
learningRouter.put('/topics/:topicId/progress', async (req, res, next) => {
  const topicId = validTopic(req, res); const parsed = completedSchema.safeParse(req.body)
  if (!topicId) return
  if (!parsed.success) return res.status(400).json({ error: 'Completion value must be true or false.' })
  try {
    const result = await pool.query('INSERT INTO topic_progress (user_id, topic_id, completed, updated_at) VALUES ($1, $2, $3, NOW()) ON CONFLICT (user_id, topic_id) DO UPDATE SET completed = EXCLUDED.completed, updated_at = NOW() RETURNING topic_id, completed', [req.session.userId, topicId, parsed.data.completed])
    res.json(result.rows[0])
  } catch (error) { next(error) }
})

// Input: topic ID and true/false. Output: saved bookmark state. Failure: invalid value returns 400.
learningRouter.put('/bookmarks/:topicId', async (req, res, next) => {
  const topicId = validTopic(req, res); const parsed = bookmarkSchema.safeParse(req.body)
  if (!topicId) return
  if (!parsed.success) return res.status(400).json({ error: 'Saved value must be true or false.' })
  try {
    if (parsed.data.saved) await pool.query('INSERT INTO bookmarks (user_id, topic_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [req.session.userId, topicId])
    else await pool.query('DELETE FROM bookmarks WHERE user_id = $1 AND topic_id = $2', [req.session.userId, topicId])
    res.json({ topicId, saved: parsed.data.saved })
  } catch (error) { next(error) }
})

// Input: topic ID. Output: marks the topic as the learner's most recent stop. Failure: invalid ID returns 400.
learningRouter.post('/activity/visit', async (req, res, next) => {
  const parsed = visitSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'Invalid topic.' })
  try {
    await pool.query('INSERT INTO topic_progress (user_id, topic_id, last_visited_at) VALUES ($1, $2, NOW()) ON CONFLICT (user_id, topic_id) DO UPDATE SET last_visited_at = NOW()', [req.session.userId, parsed.data.topicId])
    res.status(204).end()
  } catch (error) { next(error) }
})
