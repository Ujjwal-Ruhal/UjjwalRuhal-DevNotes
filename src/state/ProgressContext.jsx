// What this file does: Loads private topic progress and bookmarks from the API. Why we need it: Learning state must belong to a signed-in account, not a shared browser storage slot. How it connects: App and TopicPage read these values; server/learning.js checks their session owner.
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { api } from '../api.js'
import { useAuth } from './AuthContext.jsx'
const ProgressContext = createContext(null)

// Input: child components. Output: server-backed progress actions. Failure: API errors are kept as a readable message and can be retried.
export function ProgressProvider({ children }) {
  const { user, ready } = useAuth()
  const [completed, setCompleted] = useState([]); const [saved, setSaved] = useState([]); const [lastTopicId, setLastTopicId] = useState(null); const [error, setError] = useState('')
  const refresh = useCallback(async () => {
    if (!user) { setCompleted([]); setSaved([]); setLastTopicId(null); return }
    const result = await api.get('/learning/state')
    setCompleted(result.data.completed); setSaved(result.data.bookmarks); setLastTopicId(result.data.lastTopicId); setError('')
  }, [user?.id])
  useEffect(() => {
    let active = true
    if (!ready) return () => { active = false }
    if (!user) { setCompleted([]); setSaved([]); setLastTopicId(null); return () => { active = false } }
    api.get('/learning/state').then(({ data }) => { if (active) { setCompleted(data.completed); setSaved(data.bookmarks); setLastTopicId(data.lastTopicId); setError('') } }).catch(() => { if (active) setError('Could not load your saved learning progress.') })
    return () => { active = false }
  }, [ready, user?.id])

  // Input: topic ID. Output: server-saved completed state. Failure: rejects so the UI can tell the learner it was not saved.
  async function toggleCompleted(topicId) {
    const next = !completed.includes(topicId)
    await api.put(`/learning/topics/${encodeURIComponent(topicId)}/progress`, { completed: next })
    setCompleted((current) => next ? [...new Set([...current, topicId])] : current.filter((id) => id !== topicId))
  }
  // Input: topic ID. Output: server-saved bookmark state. Failure: rejects if the API did not save the change.
  async function toggleSaved(topicId) {
    const next = !saved.includes(topicId)
    await api.put(`/learning/bookmarks/${encodeURIComponent(topicId)}`, { saved: next })
    setSaved((current) => next ? [...new Set([...current, topicId])] : current.filter((id) => id !== topicId))
  }
  return <ProgressContext.Provider value={{ completed, saved, lastTopicId, error, refresh, toggleCompleted, toggleSaved }}>{children}</ProgressContext.Provider>
}
export const useProgress = () => useContext(ProgressContext)
