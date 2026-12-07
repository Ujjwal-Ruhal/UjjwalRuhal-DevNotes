// What this file does: Lets a learner create, edit, and remove one private note for the open topic. Why we need it: Notes belong to the signed-in learner and should survive browser restarts. How it connects: The API stores plain text and checks the session user for every request.
import { useEffect, useState } from 'react'
import { LockKeyhole, Pencil, Save, Trash2 } from 'lucide-react'
import { api } from '../api.js'
import { useAuth } from '../state/AuthContext.jsx'
import AuthDialog from './AuthDialog.jsx'

// Input: topic ID and title. Output: a private plain-text note editor. Failure: displays a simple message when the server cannot load or save the note.
export default function PrivateNotes({ topicId, title }) {
  const { user } = useAuth(); const [note, setNote] = useState(null); const [body, setBody] = useState(''); const [editing, setEditing] = useState(false); const [loading, setLoading] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [authOpen, setAuthOpen] = useState(false)
  useEffect(() => {
    let active = true
    if (!user) { setNote(null); setBody(''); setEditing(false); return () => { active = false } }
    setLoading(true); setError('')
    api.get(`/learning/topics/${encodeURIComponent(topicId)}/note`).then(({ data }) => { if (active) { setNote(data.note); setBody(data.note?.body ?? ''); setEditing(!data.note) } }).catch((cause) => { if (active) { setError(cause.response?.data?.error || 'Could not load your note.'); setEditing(true) } }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [topicId, user?.id])

  // Input: form submit event. Output: creates or updates the note, scoped by the server session. Failure: leaves text in the editor and shows an error.
  async function saveNote(event) {
    event.preventDefault(); if (!body.trim()) { setError('Write a note before saving.'); return }
    setBusy(true); setError('')
    try { const request = note ? api.patch : api.post; const { data } = await request(`/learning/topics/${encodeURIComponent(topicId)}/note`, { body }); setNote(data.note); setBody(data.note.body); setEditing(false) }
    catch (cause) { setError(cause.response?.data?.error || 'Could not save your note.') }
    finally { setBusy(false) }
  }
  // Input: no arguments. Output: deletes this topic note from the account after confirmation. Failure: keeps the note visible if deletion fails.
  async function deleteNote() {
    if (!window.confirm(`Delete your note for “${title}”?`)) return
    setBusy(true); setError('')
    try { await api.delete(`/learning/topics/${encodeURIComponent(topicId)}/note`); setNote(null); setBody(''); setEditing(true) }
    catch (cause) { setError(cause.response?.data?.error || 'Could not delete your note.') }
    finally { setBusy(false) }
  }

  // On the first render after sign-in, the request has not finished yet, so note is still null. Treat that as an empty editable note instead of reading note.body.
  const showEditor = editing || !note
  return <section className="private-notes"><div className="notes-title"><div><span className="eyebrow">PRIVATE TO YOU</span><h2>Your notes</h2></div><LockKeyhole size={17}/></div>
    {!user ? <div className="notes-locked"><p>Sign in to save a private note for this lesson.</p><button className="complete-button" onClick={() => setAuthOpen(true)}>Sign in to take notes</button></div> : loading ? <p className="notes-status">Loading your note…</p> : showEditor ? <form onSubmit={saveNote}><label className="sr-only" htmlFor={`note-${topicId}`}>Note for {title}</label><textarea id={`note-${topicId}`} maxLength={20000} value={body} onChange={(event) => setBody(event.target.value)} placeholder="Write a thought, question, or Markdown-style note…"/><div className="note-editor-footer"><small>{body.length.toLocaleString()} / 20,000 characters · plain text</small><div>{note && <button type="button" className="complete-button" onClick={() => { setBody(note.body); setEditing(false); setError('') }} disabled={busy}>Cancel</button>}<button className="complete-button done" disabled={busy}>{busy ? 'Saving…' : <><Save size={14}/> Save note</>}</button></div></div></form> : <><pre className="note-display">{note.body}</pre><div className="note-editor-footer"><small>Updated {new Date(note.updated_at).toLocaleString()}</small><div><button className="icon-action" onClick={() => setEditing(true)} aria-label="Edit note"><Pencil size={15}/></button><button className="icon-action danger-action" onClick={deleteNote} aria-label="Delete note" disabled={busy}><Trash2 size={15}/></button></div></div></>}
    {error && <p role="alert" className="note-error">{error}</p>}{authOpen && <AuthDialog onClose={() => setAuthOpen(false)}/>}</section>
}
