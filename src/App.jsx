import WelcomeGate from './components/WelcomeGate.jsx'
// What this file does: Defines the app shell, topic routes, sidebar, and search. Why we need it: It connects the content system to a usable site. How it connects: main.jsx mounts it; TopicPage renders registered lessons.
import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { BookOpen, ChevronDown, Code2, Menu, Search, X } from 'lucide-react'
import { categories } from './categories.js'
import { topics, topicsByCategory, getTopic } from './content/registry.js'
import TopicPage from './components/TopicPage.jsx'
import { TopicContext } from './components/TopicParts.jsx'
import AuthDialog from './components/AuthDialog.jsx'
import Dashboard from './components/Dashboard.jsx'
import { ProgressProvider, useProgress } from './state/ProgressContext.jsx'
import { AuthProvider, useAuth } from './state/AuthContext.jsx'

function Shell() {
  useEffect(() => {
    const shortcutBadge = document.querySelector('.search-wrap kbd')
    if (shortcutBadge) {
      const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘ + K' : 'Ctrl + K'
      shortcutBadge.textContent = shortcut
      shortcutBadge.removeAttribute('title')
      shortcutBadge.dataset.tooltip = `Press ${shortcut} to focus search, then use ↑ / ↓ and Enter to open a topic.`
      shortcutBadge.setAttribute('aria-label', `Keyboard shortcut: ${shortcut}. Focus search, then use arrow keys and Enter to open a topic.`)
      shortcutBadge.tabIndex = 0
    }
    const handleSearchShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        const searchInput = document.querySelector('input[aria-label="Search lessons"]')
        searchInput?.focus()
        searchInput?.select()
        return
      }
      const searchInput = document.querySelector('input[aria-label="Search lessons"]')
      if (document.activeElement !== searchInput) return
      const results = document.querySelector('.search-results')
      const items = Array.from(results?.querySelectorAll('a') ?? [])
      if (!items.length) return
      const current = Number(results.dataset.activeIndex ?? -1)
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        const next = current < 0
          ? (event.key === 'ArrowDown' ? 0 : items.length - 1)
          : (current + (event.key === 'ArrowDown' ? 1 : items.length - 1)) % items.length
        results.dataset.activeIndex = String(next)
        items.forEach((item, index) => item.setAttribute('aria-selected', String(index === next)))
        items[next].scrollIntoView({ block: 'nearest' })
      } else if (event.key === 'Enter' && current >= 0 && current < items.length) {
        event.preventDefault()
        items[current].click()
      }
    }
    const resetSearchSelection = () => {
      const results = document.querySelector('.search-results')
      if (!results) return
      delete results.dataset.activeIndex
      results.querySelectorAll('a[aria-selected]').forEach((item) => item.removeAttribute('aria-selected'))
    }
    const sidebarHeaderToggle = document.querySelector('.mobile-close')
    const toggleSidebar = (event) => {
      event.preventDefault()
      event.stopImmediatePropagation()
      setMenuOpen((isOpen) => !isOpen)
    }
    if (sidebarHeaderToggle) {
      sidebarHeaderToggle.setAttribute('aria-label', 'Toggle learning path')
      sidebarHeaderToggle.addEventListener('click', toggleSidebar, true)
    }
    const searchInput = document.querySelector('input[aria-label="Search lessons"]')
    searchInput?.addEventListener('input', resetSearchSelection)
    window.addEventListener('keydown', handleSearchShortcut)
    return () => {
      searchInput?.removeEventListener('input', resetSearchSelection)
      sidebarHeaderToggle?.removeEventListener('click', toggleSidebar, true)
      window.removeEventListener('keydown', handleSearchShortcut)
    }
  }, [])

  const [menuOpen, setMenuOpen] = useState(false); const [query, setQuery] = useState(''); const [authOpen, setAuthOpen] = useState(() => new URLSearchParams(window.location.search).get('signin') === '1'); const [expandedCategories, setExpandedCategories] = useState(() => Object.fromEntries(categories.map((category) => [category.id, false]))); const location = useLocation(); const { completed } = useProgress(); const { user, logout } = useAuth()
  const current = topics.find((topic) => location.pathname === `/learn/${topic.id}`) ?? topics[0]
  const matches = useMemo(() => query.trim() ? topics.filter((topic) => `${topic.title} ${topic.categoryTitle} ${topic.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase())) : [], [query])
  return <div className="app-shell"><header className="topbar"><button className="mobile-menu icon-action" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button><Link to="/learn" className="brand"><span className="brand-mark"><Code2 size={19}/></span><span>dev<span className="brand-accent">notes</span></span></Link><div className="search-wrap"><Search size={17}/><input placeholder="Search lessons..." value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search lessons"/><kbd>⌘ K</kbd>{matches.length > 0 && <div className="search-results">{matches.map((topic) => <Link key={topic.id} to={`/learn/${topic.id}`} onClick={() => setQuery('')}><span>{topic.title}</span><small>{topic.categoryTitle}</small></Link>)}</div>}</div>{user && <Link className="dashboard-link" to="/dashboard">Dashboard</Link>}{user ? <div className="user-actions"><span className="user-name">{user.name}</span><button className="signin-button" onClick={async () => { try { await logout() } catch { /* Keep the visible account state if the server could not end the session. */ } }}>Log out</button></div> : <button className="signin-button" onClick={() => setAuthOpen(true)}>Sign in <span>→</span></button>}</header>
    <div className="workspace"><aside className={`sidebar ${menuOpen ? 'open' : ''}`}><div className="side-top"><div className="sidebar-label">LEARNING PATH</div><button aria-label="Close menu" className="mobile-close icon-action" onClick={() => setMenuOpen(false)}><X size={17}/></button></div>{categories.map((category) => { const items = topicsByCategory(category.id); const count = items.filter((item) => completed.includes(item.id)).length; const expanded = expandedCategories[category.id]; return <div className="category-group" key={category.id}><div className="category-heading"><span>{category.title}</span><button className={`category-toggle ${expanded ? '' : 'collapsed'}`} aria-label={`${expanded ? 'Collapse' : 'Expand'} ${category.title} topics`} aria-expanded={expanded} onClick={() => setExpandedCategories((currentState) => ({ ...currentState, [category.id]: !currentState[category.id] }))}><ChevronDown size={14}/></button></div>{expanded && <>{items.map((topic) => <Link onClick={() => setMenuOpen(false)} className={`topic-link ${current.id === topic.id ? 'current' : ''}`} key={topic.id} to={`/learn/${topic.id}`}><span className="status-dot" title={completed.includes(topic.id) ? 'Topic completed' : 'Topic not completed'}>{completed.includes(topic.id) ? '✓' : ''}</span>{topic.title}</Link>)}{items.length > 0 && <div className="category-progress"><div className="progress-track"><span style={{ width: `${count / items.length * 100}%` }}/></div><small>{count} of {items.length} complete</small></div>}</>}</div>})}{user && <Link className="sidebar-dashboard" to="/dashboard" onClick={() => setMenuOpen(false)}>Your dashboard</Link>}<div className="sidebar-note"><div className="note-icon"><BookOpen size={17}/></div><p><strong>Small steps add up.</strong><br/>A little learning each day goes a long way.</p></div></aside><main className="main-content"><div className="content-wrap"><div className="breadcrumb"><span>Learning path</span><span className="crumb-slash">/</span><span>{location.pathname === '/dashboard' ? 'Dashboard' : location.pathname === '/guide' ? 'Guide' : current.categoryTitle}</span>{location.pathname !== '/dashboard' && <><span className="crumb-slash">/</span><span className="crumb-current">{location.pathname === '/guide' ? 'How to add a topic' : current.title}</span></>}</div><Routes><Route path="/learn" element={<Navigate to={`/learn/${topics[0]?.id ?? ''}`} replace/>}/><Route path="/learn/:id" element={<TopicRoute/>}/><Route path="/dashboard" element={<Dashboard/>}/><Route path="/guide" element={<GuidePage/>}/><Route path="*" element={<Navigate to="/learn" replace/>}/></Routes><footer>Made for curious minds <span>✳</span><span className="footer-credit">Created by Ujjwal Ruhal</span><Link to="/guide">How to add a topic</Link></footer></div></main></div>{authOpen && <AuthDialog onClose={() => setAuthOpen(false)}/>}</div>
}
function GuidePage() { return <article className="topic-page guide-page"><div className="topic-heading"><div className="eyebrow">DEVNOTES GUIDE</div><h1>How to add a topic</h1><p>A short guide for extending DevNotes with another learning lesson.</p></div><section className="lesson-section"><h2>1. Create the lesson file</h2><p>Add a JSON lesson record under <code>src/content/data/react/</code> or <code>src/content/data/javascript/</code>, with a unique topic id and the next order number in that category.</p><pre className="guide-code"><code>{`src/content/data/react/my-topic.json`}</code></pre></section><section className="lesson-section"><h2>2. Add topic metadata and lesson content</h2><p>Put <code>metadata</code> and <code>lesson</code> fields in JSON. Then add a thin JSX wrapper that imports the JSON and renders it with <code>StructuredLesson</code>. Shared components provide the consistent example, output, glossary, mistake, and exercise layout.</p><pre className="guide-code"><code>{`{
  "metadata": { "id": "my-topic", "title": "My topic", "category": "react", "order": 38, "tags": ["basics"] },
  "lesson": {
    "title": "My topic",
    "intro": "What this lesson teaches",
    "what": "Explain the core idea",
    "realLife": "Add a simple analogy",
    "code": "console.log(\"Hello\")",
    "output": "Hello",
    "happened": "Explain why Hello was printed",
    "lines": ["Explain each important line"],
    "examples": [],
    "compare": { "leftTitle": "A", "rightTitle": "B", "rows": [], "diagram": "A to B" },
    "industry": "Describe a real use",
    "mistakes": [],
    "exercises": []
  }
}`}</code></pre>
<pre className="guide-code"><code>{`import StructuredLesson from '../../components/StructuredLesson.jsx'\nimport content from '../data/react/my-topic.json'\nexport const metadata = content.metadata\nexport default function MyTopic() { return <StructuredLesson lesson={content.lesson}/> }`}</code></pre></section><section className="lesson-section"><h2>3. Preview it locally</h2><p>The topic registry discovers files in the content folders automatically, so you do not need to add a route by hand. Start the app with <code>npm run dev</code>, open the topic from the learning path, and check its code examples and layout. Run <code>npm run build</code> to check the production bundle.</p></section><div className="lesson-nav"><Link className="nav-card" to="/learn"><span><small>BACK TO</small>Learning path</span></Link></div></article> }
function TopicRoute() { const location = useLocation(); const id = location.pathname.split('/').pop(); const topic = getTopic(id); return topic ? <TopicContext.Provider value={topic}><TopicPage topic={topic}/></TopicContext.Provider> : <Navigate to="/learn" replace/> }
// Input: no props. Output: site wrapped in shared progress state. Failure: errors are visible in the browser console for development.
export default function App() { return <AuthProvider><ProgressProvider><WelcomeGate><Shell/></WelcomeGate></ProgressProvider></AuthProvider> }
