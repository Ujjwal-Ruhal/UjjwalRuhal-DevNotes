// What this file does: Shows React Fragments. Why we need it: A component can return sibling elements without an extra wrapper in the HTML. How it connects: This file is automatically found by the topic registry.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'react-fragments', title: 'Fragments', category: 'react', order: 12, tags: ['fragment', 'jsx', 'wrapper', 'react'] }
const lesson = {
  title: 'Fragments', intro: 'A Fragment groups JSX siblings without adding a real DOM element.',
  what: 'React components must return one value. A Fragment lets you group siblings for React while leaving the browser HTML without an extra wrapper.',
  realLife: 'A folder groups papers for you but does not get printed as another page in the report.',
  code: `function HeadingAndText() {\n  return (\n    <>\n      <h2>React</h2>\n      <p>Build interfaces from components.</p>\n    </>\n  )\n}`, language: 'jsx', output: 'Browser DOM contains an h2 and a p; there is no extra wrapper element.',
  happened: 'The short Fragment syntax groups the heading and paragraph so the component can return both siblings.',
  lines: ['The opening Fragment starts a React-only group.', 'The heading and paragraph are sibling elements.', 'The closing Fragment ends the group.', 'Replacing it with a div adds that div to the browser DOM.'],
  deepDive: [{"title": "Fragments add no DOM wrapper", "body": "React.Fragment groups sibling elements in the component tree without adding a div to the browser DOM. The short syntax <>...</> works for unkeyed fragments."}, {"title": "Keyed fragments", "body": "When mapping a group of siblings, use <React.Fragment key={id}> because the short fragment syntax cannot receive a key. Keys identify the group among its siblings."}, {"title": "Choose semantic wrappers when useful", "body": "A fragment is not always better. A main, section, list, or div may provide meaningful structure or styling. Avoid extra wrappers only when they would harm layout or semantics."}],
  useWhen: "Use a Fragment when siblings need grouping without an extra DOM node; use a semantic wrapper when it provides meaning, layout, or styling.",
  examples: [{"title": "Group siblings without a div", "explanation": "A second short example showing the same topic in another practical situation.", "language": "jsx", "code": "return <><h2>Tip</h2><p>Save your work.</p></>", "output": "A heading and paragraph render as siblings.", "happened": "The Fragment groups elements but adds no DOM node."}],
  compare: { leftTitle: 'Fragment', rightTitle: 'div wrapper', rows: [['Adds no DOM node', 'Adds a real DOM node'], ['Good when only grouping is needed', 'Good when a styled or semantic wrapper is needed']], diagram: 'Fragment → h2 + p     DOM: h2 + p' },
  industry: 'Fragments keep list rows and page sections from gaining unnecessary wrapper elements.', tip: 'Use a meaningful semantic element when the group has a role, such as section or nav.',
  mistakes: ['Using a Fragment when you need a className or layout styling.', 'Forgetting every returned sibling needs a key when mapping Fragments.', 'Writing mismatched opening and closing Fragment tags.'],
  exercises: [{ question: 'Return an h3 and a paragraph without a div.', hint: 'Wrap both in <> and </>.' }, { question: 'When should you use a section instead?', hint: 'Use section if the group has a real page meaning or styling need.' }],
}
export default function FragmentsTopic() { return <StructuredLesson lesson={lesson}/> }
