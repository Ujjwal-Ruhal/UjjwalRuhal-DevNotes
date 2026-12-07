// What this file does: Shows the signed-in learner's progress, last lesson, saved lessons, and recent notes. Why we need it: A learner needs one place to continue and review their work. How it connects: The API supplies private data using the active server session.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Bookmark, BookOpen, RotateCw } from 'lucide-react'
import { api } from '../api.js'
import { categories } from '../categories.js'
import { getTopic, topics, topicsByCategory } from '../content/registry.js'
import { useAuth } from '../state/AuthContext.jsx'
import AuthDialog from './AuthDialog.jsx'

// Input: no props. Output: private overview or sign-in prompt. Failure: displays a retry action if dashboard data is temporarily unavailable.
export default function Dashboard() {
  const { user } = useAuth(); const [data, setData] = useState(null); const [error, setError] = useState(''); const [authOpen, setAuthOpen] = useState(false); const [reload, setReload] = useState(0)
  useEffect(() => {
    let active = true
    if (!user) { setData(null); return () => { active = false } }
    setError(''); api.get('/learning/dashboard').then(({ data: result }) => { if (active) setData(result) }).catch(() => { if (active) setError('Could not load your dashboard. Please try again.') })
    return () => { active = false }
  }, [user?.id, reload])
  if (!user) return <div className="dashboard-page"><div className="dashboard-locked"><BookOpen size={24}/><h1>Your learning dashboard</h1><p>Sign in to see your progress, saved lessons, and recent notes.</p><button className="auth-submit" onClick={() => setAuthOpen(true)}>Sign in</button></div>{authOpen && <AuthDialog onClose={() => setAuthOpen(false)}/>}</div>
  const lastTopic = getTopic(data?.lastTopicId) ?? topics[0]
  const completed = data?.completed ?? []; const bookmarks = data?.bookmarks ?? []; const recentNotes = data?.recentNotes ?? []
  return <div className="dashboard-page"><div className="dashboard-heading"><div><span className="eyebrow">YOUR LEARNING SPACE</span><h1>Welcome, {user.name}</h1><p>Your learning progress is saved to your account.</p></div><button className="icon-action" onClick={() => setReload((number) => number + 1)} aria-label="Refresh dashboard"><RotateCw size={16}/></button></div>
    {error && <div className="dashboard-error" role="alert">{error}<button className="text-button" onClick={() => setReload((number) => number + 1)}>Try again</button></div>}
    <section className="continue-card"><div><span className="eyebrow">CONTINUE LEARNING</span><h2>{lastTopic?.title ?? 'Choose a lesson'}</h2><p>{lastTopic ? `${lastTopic.categoryTitle} · Pick up where you left off.` : 'Start with a short lesson.'}</p></div>{lastTopic && <Link className="auth-submit continue-link" to={`/learn/${lastTopic.id}`}>Continue <ArrowRight size={16}/></Link>}</section>
    <div className="dashboard-metrics"><div className="metric-card"><span>Lessons completed</span><strong>{completed.length} <small>/ {topics.length}</small></strong></div><div className="metric-card"><span>Bookmarked lessons</span><strong>{bookmarks.length}</strong></div><div className="metric-card"><span>Recent notes</span><strong>{recentNotes.length}</strong></div></div>
    <section className="dashboard-section"><div className="dashboard-section-heading"><h2>Progress by category</h2></div><div className="category-progress-grid">{categories.map((category) => { const list = topicsByCategory(category.id); const count = list.filter((topic) => completed.includes(topic.id)).length; const percent = list.length ? Math.round(count / list.length * 100) : 0; return <div className="dashboard-category" key={category.id}><div><strong>{category.title}</strong><span>{count}/{list.length} · {percent}%</span></div><div className="progress-track"><span style={{ width: `${percent}%` }}/></div></div> })}</div></section>
    <div className="dashboard-columns"><section className="dashboard-section"><div className="dashboard-section-heading"><h2>Recent notes</h2></div>{recentNotes.length ? <ul className="dashboard-list">{recentNotes.map((note) => { const topic = getTopic(note.topic_id); return <li key={note.topic_id}><Link to={`/learn/${note.topic_id}`}><strong>{topic?.title ?? note.topic_id}</strong><p>{note.body.slice(0, 130)}{note.body.length > 130 ? '…' : ''}</p><small>{new Date(note.updated_at).toLocaleDateString()}</small></Link></li> })}</ul> : <p className="empty-state">Your saved notes will appear here.</p>}</section>
      <section className="dashboard-section"><div className="dashboard-section-heading"><h2>Bookmarks</h2><Bookmark size={16}/></div>{bookmarks.length ? <ul className="dashboard-list compact">{bookmarks.map((id) => { const topic = getTopic(id); return <li key={id}><Link to={`/learn/${id}`}><strong>{topic?.title ?? id}</strong><small>{topic?.categoryTitle ?? 'Lesson'}</small></Link></li> })}</ul> : <p className="empty-state">Bookmark a lesson to find it quickly later.</p>}</section></div>
  </div>
}
