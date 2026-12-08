// What this file does: Holds small reusable lesson building blocks. Why we need it: Topic files stay focused on teaching, while these components keep a consistent layout. How it connects: Topic components import the pieces they need.
import { createContext, useContext, useState } from 'react'
import { Check, Clipboard, Lightbulb, TriangleAlert } from 'lucide-react'
import SyntaxHighlighter from 'react-syntax-highlighter/dist/esm/prism-light'
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript'
import jsx from 'react-syntax-highlighter/dist/esm/languages/prism/jsx'
import markup from 'react-syntax-highlighter/dist/esm/languages/prism/markup'
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

SyntaxHighlighter.registerLanguage('javascript', javascript)
SyntaxHighlighter.registerLanguage('jsx', jsx)
SyntaxHighlighter.registerLanguage('markup', markup)
SyntaxHighlighter.registerLanguage('css', css)

export const TopicContext = createContext(null)

const courseTerms = {
  javascript:[
    {term:'ECMAScript',meaning:'The standardized core language specification that JavaScript engines implement.',aliases:['ecmascript','javascript','js']},
    {term:'DOM',fullForm:'Document Object Model',meaning:'The browser’s object tree for a page, which scripts can read and update.',aliases:['dom','document','browser','event','element','storage']},
    {term:'API',fullForm:'Application Programming Interface',meaning:'A defined way for one piece of software to request data or behavior from another.',aliases:['api','fetch','network','axios','storage','browser','module']},
    {term:'JSON',fullForm:'JavaScript Object Notation',meaning:'A text format for exchanging structured data; JSON.parse reads it and JSON.stringify writes it.',aliases:['json','data','fetch','network','storage','api']},
    {term:'URL',fullForm:'Uniform Resource Locator',meaning:'An address identifying where a web resource can be found.',aliases:['url','fetch','route','link','http']},
    {term:'HTTP',fullForm:'Hypertext Transfer Protocol',meaning:'The request/response protocol commonly used to transfer web resources.',aliases:['http','fetch','network','api','request','response']},
    {term:'RegExp',fullForm:'Regular Expression',meaning:'A pattern used to search, validate, or replace text.',aliases:['regexp','regex','regular expression']},
    {term:'IIFE',fullForm:'Immediately Invoked Function Expression',meaning:'A function expression called immediately, historically used to create a local scope.',aliases:['iife','closure','scope']},
    {term:'NaN',fullForm:'Not-a-Number',meaning:'A special numeric value representing an invalid or unrepresentable number result.',aliases:['nan','number','type','conversion','parse']},
    {term:'UTF-8',fullForm:'8-bit Unicode Transformation Format',meaning:'A common text encoding capable of representing characters from many writing systems.',aliases:['utf','string','text','encoding']}],
  react:[
    {term:'JSX',fullForm:'JavaScript XML',meaning:'A JavaScript syntax extension for describing UI; build tools transform it into React element creation.',aliases:['jsx','element','render','component']},
    {term:'UI',fullForm:'User Interface',meaning:'The visible and interactive part of an application that people use.',aliases:['ui','interface','component','render','visual']},
    {term:'DOM',fullForm:'Document Object Model',meaning:'The browser’s page tree; React updates the DOM to match the rendered UI.',aliases:['dom','ref','browser','event','portal']},
    {term:'API',fullForm:'Application Programming Interface',meaning:'A defined interface for using a library, browser feature, or server service.',aliases:['api','context','hook','fetch','network','axios','request']},
    {term:'SPA',fullForm:'Single-Page Application',meaning:'An app that changes views in the browser while reusing a loaded page shell.',aliases:['spa','routing','route','navigation']},
    {term:'SSR',fullForm:'Server-Side Rendering',meaning:'Rendering HTML on a server before sending it to the browser.',aliases:['ssr','server rendering','server-side']},
    {term:'CSR',fullForm:'Client-Side Rendering',meaning:'Rendering UI in the user’s browser, typically after JavaScript loads.',aliases:['csr','client rendering','client-side']},
    {term:'HTTP',fullForm:'Hypertext Transfer Protocol',meaning:'The request/response protocol used for most web communication.',aliases:['http','fetch','network','request','response','axios']},
    {term:'JSON',fullForm:'JavaScript Object Notation',meaning:'A text data format often used by APIs to exchange objects and arrays.',aliases:['json','data','fetch','network','api']},
    {term:'ARIA',fullForm:'Accessible Rich Internet Applications',meaning:'Attributes that expose accessible names, roles, and states when native HTML needs added information.',aliases:['aria','accessibility','accessible','screen reader','landmark']}],
}

function TopicTerms({ topic }) {
  const category = topic?.category ?? topic?.categoryId
  const terms = courseTerms[category]
  if (!terms) return null
  const searchText = `${topic?.title ?? ''} ${topic?.intro ?? ''} ${(topic?.tags ?? []).join(' ')}`.toLowerCase()
  let relevant = terms.filter((term) => term.aliases.some((alias) => searchText.includes(alias)))
  if (!relevant.length) relevant = terms.slice(0, 2)
  return <Section title="Key terms and full forms"><div className="table-wrap"><table className="compare-table topic-terms"><thead><tr><th>Term</th><th>Full form</th><th>Meaning</th></tr></thead><tbody>{relevant.map((term) => <tr key={term.term}><th scope="row">{term.term}</th><td>{term.fullForm ?? '—'}</td><td>{term.meaning}</td></tr>)}</tbody></table></div></Section>
}

export function TopicGlossary() { const topic = useContext(TopicContext); return <>{TopicTerms({ topic })}</> }
export function Section({ title, children }) { return <section className="lesson-section"><h2>{title}</h2>{children}</section> }
export function RealLifeExample({ children }) { return <div className="real-life"><span className="eyebrow">A real-life way to think about it</span><p>{children}</p></div> }
export function Callout({ type = 'tip', children }) { const Icon = type === 'warning' ? TriangleAlert : Lightbulb; return <aside className={`callout ${type}`}><Icon size={18}/><p>{children}</p></aside> }
export function CommonMistakes({ items }) { return <Section title="Common mistakes"><ul className="mistake-list">{items.map((item) => <li key={item}>{item}</li>)}</ul></Section> }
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
