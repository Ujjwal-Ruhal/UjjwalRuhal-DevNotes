// What this file does: Shows the signup and login forms. Why we need it: Learners need a clear way to use the new account endpoints. How it connects: AuthContext sends validated form values to the backend.
import { useState } from 'react'
import { X } from 'lucide-react'
import { useAuth } from '../state/AuthContext.jsx'

// Input: close callback. Output: accessible account dialog. Failure: shows a safe server error without exposing database details.
export default function AuthDialog({ onClose }) {
  const [mode, setMode] = useState('login'); const [fields, setFields] = useState({ name: '', email: '', password: '' }); const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const { login, signup } = useAuth()
  async function handleSubmit(event) { event.preventDefault(); setError(''); setBusy(true); try { await (mode === 'login' ? login({ email: fields.email, password: fields.password }) : signup(fields)); onClose() } catch (cause) { setError(cause.response?.data?.error || 'Could not reach the server. Please try again.') } finally { setBusy(false) } }
  return <div className="dialog-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title"><button className="dialog-close icon-action" onClick={onClose} aria-label="Close"><X size={18}/></button><span className="eyebrow">YOUR LEARNING SPACE</span><h2 id="auth-title">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2><p>{mode === 'login' ? 'Pick up where you left off.' : 'Save your progress and notes as you learn.'}</p><form onSubmit={handleSubmit}>
    {mode === 'signup' && <label>Your name<input autoComplete="name" maxLength="80" required value={fields.name} onChange={(event) => setFields({ ...fields, name: event.target.value })}/></label>}
    <label>Email<input type="email" autoComplete="email" maxLength="254" required value={fields.email} onChange={(event) => setFields({ ...fields, email: event.target.value })}/></label>
    <label>Password<input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} minLength={mode === 'login' ? 1 : 10} maxLength="128" required value={fields.password} onChange={(event) => setFields({ ...fields, password: event.target.value })}/>{mode === 'signup' && <small>Use 10 to 128 characters. Avoid common passwords.</small>}</label>
    {error && <div role="alert" className="auth-error">{error}</div>}<button className="auth-submit" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
  </form><div className="auth-switch">{mode === 'login' ? 'New to DevNotes?' : 'Already have an account?'} <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError('') }}>{mode === 'login' ? 'Create account' : 'Sign in'}</button></div></section></div>
}
