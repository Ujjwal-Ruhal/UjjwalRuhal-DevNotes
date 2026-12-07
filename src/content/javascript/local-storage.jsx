// What this file does: Shows how localStorage keeps small text values in one browser. Why we need it: Some preferences should remain after a page reload. How it connects: The content registry collects this JavaScript lesson.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'js-local-storage', title: 'localStorage', category: 'javascript', order: 27, tags: ['localStorage', 'browser', 'storage', 'javascript'] }
const lesson = {
  title: 'localStorage', intro: 'localStorage saves string values in the current browser for later visits.',
  what: 'The browser stores each value as text under a key. Data stays for that browser and site until it is removed. It is not a server backup and is not private from scripts running on the same site.',
  realLife: 'A browser can remember your preferred theme, like a sticky note kept in that browser.',
  code: `localStorage.setItem('theme', 'dark')\nconst theme = localStorage.getItem('theme')\nconsole.log(theme)`, language: 'javascript', output: 'dark',
  happened: 'setItem saves the text dark under the key theme. getItem reads that text back, then console.log displays it.',
  lines: ['The key is theme; the stored value is dark.', 'setItem accepts strings and saves them in this browser.', 'getItem returns the saved string or null if the key is missing.', 'For objects, use JSON.stringify and JSON.parse carefully.'],
  deepDive: [{"title": "Storage contains strings", "body": "localStorage.setItem converts values to strings. Store structured data with JSON.stringify and parse it with error handling. JSON cannot represent every JavaScript value."}, {"title": "Browser-only and failure cases", "body": "localStorage is available in a browser origin, not during ordinary server rendering. Access may be unavailable or throw due to privacy settings or quota. Keep reads and writes behind a safe boundary."}, {"title": "Not for secrets", "body": "Local storage is readable by scripts running on the same origin, so an XSS bug can expose it. Never place session tokens, passwords, or private credentials there. Use secure server-managed cookies for sessions."}],
  examples: [{"title": "Save a harmless preference", "explanation": "Store simple preferences as text; never save passwords or session tokens here.", "code": "localStorage.setItem('theme', 'dark')\nconst theme = localStorage.getItem('theme')\nconsole.log(theme)", "output": "dark", "happened": "setItem saves a string for this browser origin; getItem reads it later."}],
  useWhen: "Use localStorage for small non-sensitive preferences that should persist in one browser. Use server storage for account data and never store secrets or session tokens in browser-readable storage.",
  compare: { leftTitle: 'localStorage', rightTitle: 'Server database', rows: [['Lives in one browser profile', 'Can follow an account across devices'], ['JavaScript on the same site can read it', 'Can be protected by server authorization']], diagram: 'same browser + same site → read saved preference' },
  industry: 'A site may use it for harmless preferences such as a theme or dismissed tip.', tip: 'Never put passwords, session IDs, or private notes in localStorage.',
  mistakes: ['Expecting localStorage to store objects without converting to text.', 'Assuming it is shared with another browser or device.', 'Saving secrets where same-site scripts can read them.'],
  exercises: [{ question: 'Save a language preference as English.', hint: "Use localStorage.setItem('language', 'English')." }, { question: 'Read a missing key safely.', hint: 'Check whether getItem returns null.' }],
}
export default function LocalStorageTopic() { return <StructuredLesson lesson={lesson}/> }
