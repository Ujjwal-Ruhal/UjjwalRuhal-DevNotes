import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function WelcomeGate({ children }) {
  const location = useLocation()
  let completed = false
  try {
    completed = localStorage.getItem('devnotes.welcome.completed') === 'yes' ||
      sessionStorage.getItem('devnotes.welcome.completed') === 'yes'
  } catch {
    // Allow lesson navigation when the browser blocks storage.
    completed = location.pathname !== '/'
  }
  const showWelcome = !completed || location.pathname === '/welcome'
  useEffect(() => {
    if (!showWelcome) return
    const next = location.pathname + location.search + location.hash
    window.location.replace('/welcome/index.html?next=' + encodeURIComponent(next))
  }, [showWelcome, location])
  return showWelcome ? null : children
}
