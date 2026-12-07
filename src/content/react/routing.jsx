// What this file does: Introduces client-side routing with React Router. Why we need it: A learning site needs a different page for each lesson URL. How it connects: The project wraps its app in BrowserRouter in main.jsx.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'react-routing', title: 'Routing', category: 'react', order: 24, tags: ['route', 'url', 'react-router', 'react'] }
const lesson = {
  title: 'Routing', intro: 'Routing chooses which page component to show for the current URL.',
  what: 'A route connects a URL path to a component. BrowserRouter watches browser history so navigation can happen without loading a whole new HTML page.',
  realLife: 'A building directory maps room numbers to the rooms people want to visit.',
  code: `import { BrowserRouter, Routes, Route } from 'react-router-dom'\n\nfunction App() {\n  return (\n    <BrowserRouter>\n      <Routes>\n        <Route path="/" element={<Home />} />\n        <Route path="/about" element={<About />} />\n      </Routes>\n    </BrowserRouter>\n  )\n}`, language: 'jsx', output: '/ → Home page\n/about → About page',
  happened: 'BrowserRouter watches the URL. Routes checks its Route entries and displays the element for the matching path.',
  lines: ['BrowserRouter provides routing context.', 'Routes contains the route choices.', 'path describes the URL to match.', 'element is the component shown for that URL.'],
  deepDive: [{"title": "Client-side navigation", "body": "A router updates the address and renders a matching component without requesting a new document for each link. The browser Back and Forward buttons still work because the router uses history."}, {"title": "Dynamic and nested routes", "body": "A path such as /learn/:id captures a variable segment. Nested routes can let parent layouts render an Outlet for child pages. Validate route parameters before using them to load data."}, {"title": "Server fallback and route errors", "body": "The production server must return the app entry document for client-side paths, while APIs keep their own routes. Add not-found and error handling so unknown paths do not silently show unrelated content."}],
  useWhen: "Use a static route for a fixed page and a route parameter when one component serves many IDs. Add a not-found route and server fallback for client-side paths.",
  examples: [{"title": "Match a changing topic ID", "explanation": "A second short example showing the same topic in another practical situation.", "language": "jsx", "code": "<Route path=\"/learn/:topicId\" element={<TopicPage />} />", "output": "/learn/react-props matches topicId = react-props.", "happened": "The router exposes the dynamic path segment to the route."}],
  compare: { leftTitle: 'Client-side route', rightTitle: 'Full page navigation', rows: [['Switches React content and history', 'Requests a new page from the server'], ['Feels quick after app loads', 'Reloads the full document']], diagram: 'URL path → matching Route → page component' },
  industry: 'Routing organizes dashboards, settings, product pages, and nested learning lessons.', tip: 'The production server must send the app entry page for client-side routes.',
  mistakes: ['Using Routes before providing a Router.', 'Forgetting a fallback or not-found route.', 'Assuming a server automatically knows every client-side URL.'],
  exercises: [{ question: 'Add a /help route.', hint: 'Add Route path="/help" with a Help element.' }, { question: 'Add a route for a lesson ID.', hint: 'A dynamic path can use /learn/:id.' }],
}
export default function RoutingTopic() { return <StructuredLesson lesson={lesson}/> }
