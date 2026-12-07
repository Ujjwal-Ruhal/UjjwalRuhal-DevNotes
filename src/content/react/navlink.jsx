// What this file does: Teaches NavLink for navigation that knows the active route. Why we need it: Menus can show which page the learner is reading. How it connects: React Router provides NavLink to this topic.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'react-navlink', title: 'NavLink', category: 'react', order: 25, tags: ['NavLink', 'active', 'navigation', 'react-router'] }
const lesson = {
  title: 'NavLink', intro: 'NavLink is a React Router link that can tell when its destination is active.',
  what: 'NavLink navigates like Link, and it adds an active state for the matching route. You can style that state or provide an active class.',
  realLife: 'A map highlights the current station while still letting you choose another station.',
  code: `import { NavLink } from 'react-router-dom'\n\nfunction Menu() {\n  return <NavLink to="/learn">Learn</NavLink>\n}`, language: 'jsx', output: 'At /learn, the Learn link receives the active state.',
  happened: 'NavLink compares the current route with /learn. When they match, React Router marks the link active so styles can reflect the location.',
  lines: ['NavLink comes from react-router-dom.', 'to is the destination path.', 'The link text is visible and accessible.', 'A plain anchor can reload the whole page; NavLink keeps app navigation.'],
  deepDive: [{"title": "Link semantics", "body": "NavLink renders a real anchor-like client-side link and integrates with browser history. It supports keyboard interaction, opening in a new tab, and copying the destination."}, {"title": "Active state", "body": "NavLink can provide active state through a className callback or aria-current. Exact matching controls whether a parent route is active when a nested route is open."}, {"title": "Accessibility", "body": "Use descriptive link text that names the destination. Do not build navigation from click handlers on generic elements when a link is the correct semantic control."}],
  useWhen: "Use NavLink when a navigation link needs active styling or aria-current; use Link for ordinary client-side navigation without active state.",
  examples: [{"title": "Apply a class to the active route", "explanation": "A second short example showing the same topic in another practical situation.", "language": "jsx", "code": "<NavLink to=\"/learn\" className={({ isActive }) => isActive ? 'active' : ''}>Learn</NavLink>", "output": "The active class is used when the link matches the current route.", "happened": "NavLink provides isActive to the class callback."}],
  compare: { leftTitle: 'Link', rightTitle: 'NavLink', rows: [['Navigates inside the app', 'Navigates and reports active state'], ['Good for ordinary links', 'Good for menus and tabs']], diagram: 'current URL = /learn → Learn NavLink is active' },
  industry: 'NavLink appears in sidebars, tabs, and main menus where users need to see their location.', tip: 'Use the active state for both color and another cue, such as an underline.',
  mistakes: ['Using href instead of to for React Router navigation.', 'Forgetting that parent routes can also match nested links.', 'Relying on color alone to show the active item.'],
  exercises: [{ question: 'Add a link to /dashboard.', hint: 'Render <NavLink to="/dashboard">Dashboard</NavLink>.' }, { question: 'Style the active link.', hint: 'Use className with the isActive value.' }],
}
export default function NavLinkTopic() { return <StructuredLesson lesson={lesson}/> }
