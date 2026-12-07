// What this file does: Wraps a topic in the shared lesson page layout. Why we need it: Every lesson gets the same navigation and page structure. How it connects: The registry supplies the current topic and App supplies next/previous links.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Bookmark, Check } from 'lucide-react'
import { topicsByCategory } from '../content/registry.js'
import { useProgress } from '../state/ProgressContext.jsx'
import { useAuth } from '../state/AuthContext.jsx'
import { api } from '../api.js'
import PrivateNotes from './PrivateNotes.jsx'

// Input: one registered topic. Output: the lesson with previous/next controls. Failure: invalid topic IDs are handled by App's not-found route.
export default function TopicPage({ topic }) {
  // Keep lesson navigation inside the current learning category.
  const categoryTopics = topicsByCategory(topic.category)
  const index = categoryTopics.findIndex((item) => item.id === topic.id)
  const previous = categoryTopics[index - 1]
  const next = categoryTopics[index + 1]
  const { completed, toggleCompleted, saved, toggleSaved } = useProgress()
  const { user } = useAuth(); const [saving, setSaving] = useState(false); const [actionError, setActionError] = useState('')
  const Lesson = topic.Component
  useEffect(() => {
    // The lesson reader is the scrolling element; window.scrollTo alone does not reset it.
    const reader = document.querySelector('.main-content')
    reader?.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [topic.id])
  useEffect(() => { if (user) api.post('/learning/activity/visit', { topicId: topic.id }).catch(() => {}) }, [topic.id, user?.id])
  async function changeProgress(action) { setSaving(true); setActionError(''); try { await action(topic.id) } catch { setActionError('Sign in to save this change, then try again.') } finally { setSaving(false) } }
  return <div className="topic-page"><div className="topic-actions"><span>{topic.categoryTitle} <span className="dot">·</span> {String(topic.order).padStart(2, '0')}</span><div><button className={`icon-action ${saved.includes(topic.id) ? 'selected' : ''}`} onClick={() => changeProgress(toggleSaved)} disabled={saving} aria-label={saved.includes(topic.id) ? 'Remove bookmark' : 'Bookmark topic'}><Bookmark size={16}/></button><button className={`complete-button ${completed.includes(topic.id) ? 'done' : ''}`} onClick={() => changeProgress(toggleCompleted)} disabled={saving}>{completed.includes(topic.id) ? <Check size={15}/> : null}{completed.includes(topic.id) ? 'Completed' : 'Mark complete'}</button></div></div>
    {!user && <p className="save-prompt">Sign in to save bookmarks and completion privately.</p>}{actionError && <p role="alert" className="note-error">{actionError}</p>}
    <Lesson/><PrivateNotes topicId={topic.id} title={topic.title}/><div className="lesson-nav">{previous ? <Link to={`/learn/${previous.id}`} className="nav-card"><ArrowLeft size={16}/><span><small>PREVIOUS</small>{previous.title}</span></Link> : <span/>}{next && <Link to={`/learn/${next.id}`} className="nav-card next"><span><small>NEXT LESSON</small>{next.title}</span><ArrowRight size={16}/></Link>}</div>
  </div>
}
