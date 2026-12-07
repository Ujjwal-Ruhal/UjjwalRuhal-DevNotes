// What this file does: Keeps the signed-in profile in React memory and provides account actions. Why we need it: The navbar needs to know whether to show sign-in or the user menu. How it connects: It calls api.js and wraps the page in App.jsx.
import { createContext, useContext, useEffect, useState } from 'react'
import { api, refreshCsrf } from '../api.js'
const AuthContext = createContext(null)

// Input: app children. Output: auth status and signup/login/logout actions. Failure: network errors are returned to the form for a simple message.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [ready, setReady] = useState(false)
  useEffect(() => { let active = true; Promise.all([refreshCsrf(), api.get('/auth/me')]).then(([, result]) => { if (active) setUser(result.data.user) }).catch(() => {}).finally(() => { if (active) setReady(true) }); return () => { active = false } }, [])
  async function submit(path, fields) { const result = await api.post(`/auth/${path}`, fields); setUser(result.data.user); await refreshCsrf(); return result.data.user }
  async function logout() { await api.post('/auth/logout'); setUser(null); await refreshCsrf() }
  return <AuthContext.Provider value={{ user, ready, signup: (fields) => submit('signup', fields), login: (fields) => submit('login', fields), logout }}>{children}</AuthContext.Provider>
}
export const useAuth = () => useContext(AuthContext)
