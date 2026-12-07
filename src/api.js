// What this file does: Sends same-origin API requests and keeps the CSRF token in memory. Why we need it: Cookies stay httpOnly while state-changing calls include a matching CSRF header. How it connects: AuthContext uses these functions to call the Express API.
import axios from 'axios'
export const api = axios.create({ baseURL: '/api', withCredentials: true, headers: { 'Content-Type': 'application/json' } })
let csrfToken = ''
let csrfRequest = null

// Input: none. Output: current CSRF value in memory. Failure: rejects if the API or session store is unavailable.
export async function refreshCsrf() {
  if (csrfRequest) return csrfRequest
  csrfRequest = api.get('/auth/csrf').then((response) => { csrfToken = response.data.csrfToken; return csrfToken }).finally(() => { csrfRequest = null })
  return csrfRequest
}
api.interceptors.request.use(async (config) => {
  if (['post', 'put', 'patch', 'delete'].includes(config.method?.toLowerCase())) {
    if (!csrfToken) await refreshCsrf()
    config.headers['X-CSRF-Token'] = csrfToken
  }
  return config
})
