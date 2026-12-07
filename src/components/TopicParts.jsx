// What this file does: Holds small reusable lesson building blocks. Why we need it: Topic files stay focused on teaching, while these components keep a consistent layout. How it connects: Topic components import the pieces they need.
import { useState } from 'react'
import { Check, Clipboard, Lightbulb, TriangleAlert } from 'lucide-react'
import SyntaxHighlighter from 'react-syntax-highlighter/dist/esm/prism-light'
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript'
import jsx from 'react-syntax-highlighter/dist/esm/languages/prism/jsx'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

SyntaxHighlighter.registerLanguage('javascript', javascript)
SyntaxHighlighter.registerLanguage('jsx', jsx)

export function Section({ title, children }) { return <section className="lesson-section"><h2>{title}</h2>{children}</section> }
export function RealLifeExample({ children }) { return <div className="real-life"><span className="eyebrow">A real-life way to think about it</span><p>{children}</p></div> }
export function Callout({ type = 'tip', children }) { const Icon = type === 'warning' ? TriangleAlert : Lightbulb; return <aside className={`callout ${type}`}><Icon size={18}/><p>{children}</p></aside> }
export function CommonMistakes({ items }) { return <Section title="Common mistakes"><ul className="mistake-list">{items.map((item) => <li key={item}>{item}</li>)}</ul></Section> }
export function Exercises({ items }) { const [hints, setHints] = useState({}); return <Section title="Try it yourself"><ol className="exercise-list">{items.map((exercise, i) => <li key={exercise.question}><span>{exercise.question}</span><button className="text-button" onClick={() => setHints({ ...hints, [i]: !hints[i] })}>{hints[i] ? 'Hide hint' : 'Show hint'}</button>{hints[i] && <p className="hint">Hint: {exercise.hint}</p>}</li>)}</ol></Section> }

// Input: code, expected output, and explanation strings. Output: a three-tab lesson panel. Failure: copying can be blocked by browser permissions, so the button gives feedback.
export function CodeWithOutput({ code, output, happened, preview, livePreview, language = 'jsx' }) {
  const [tab, setTab] = useState('Code'); const [copied, setCopied] = useState(false); const [previewOpen, setPreviewOpen] = useState(false)
  async function copyCode() { try { await navigator.clipboard.writeText(code); setCopied(true); window.setTimeout(() => setCopied(false), 1600) } catch { setCopied(false) } }
  const previewDocument = livePreview ? `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; connect-src 'none'; form-action 'none'"><meta name="viewport" content="width=device-width, initial-scale=1"><style>body{font:15px system-ui,sans-serif;padding:16px;background:#fff;color:#17212b}button{font:inherit;padding:8px 12px;cursor:pointer}</style></head><body>${livePreview}</body></html>` : ''
  return <div className="code-card"><div className="code-tabs">{['Code', 'Output', 'What happened?'].map((name) => <button className={tab === name ? 'active' : ''} key={name} onClick={() => setTab(name)}>{name}</button>)}{tab === 'Code' && <button className="copy-button" onClick={copyCode}>{copied ? <Check size={14}/> : <Clipboard size={14}/>} {copied ? 'Copied' : 'Copy'}</button>}</div>
    {tab === 'Code' ? <SyntaxHighlighter language={language} style={vscDarkPlus} showLineNumbers customStyle={{ margin: 0, background: '#10151c', fontSize: '13px', padding: '22px 18px' }}>{code}</SyntaxHighlighter> : <div className="output-panel">{tab === 'Output' ? <><span className="output-label">{preview ? 'LIVE OUTPUT · CLICK TO TRY' : livePreview ? 'SANDBOXED OUTPUT' : 'EXPECTED OUTPUT'}</span>{preview ?? <pre>{output}</pre>}{livePreview && <div className="sandbox-preview">{previewOpen ? <iframe title="Isolated lesson example" sandbox="allow-scripts" referrerPolicy="no-referrer" srcDoc={previewDocument}/> : <button className="run-preview" onClick={() => setPreviewOpen(true)}>Run isolated example</button>}</div>}</> : <><span className="output-label">STEP BY STEP</span><p>{happened}</p></>}</div>}
  </div>
}

// Input: lesson component and its metadata. Output: consistent article sections. Failure: missing sections are omitted, letting topics grow over time.
export function TopicLayout({ title, intro, children }) { return <article><div className="topic-heading"><span className="eyebrow">LESSON</span><h1>{title}</h1><p>{intro}</p></div>{children}</article> }
