// What this file does: Explains a React component tree. Why we need it: A tree shows how a page is divided into parent and child pieces. How it connects: The registry includes this file as a lesson.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'react-component-tree', title: 'Component tree', category: 'react', order: 13, tags: ['tree', 'parent', 'child', 'component'] }
const lesson = {
  title: 'Component tree', intro: 'React builds the page from components nested inside other components.',
  what: 'A component that renders another component is its parent. The nested component is its child. Together they form a tree (a branching structure).',
  realLife: 'A family tree shows people and the parent-child connections between them.',
  code: `function ProfileCard() {\n  return <article><h2>Asha</h2></article>\n}\nfunction Main() {\n  return <main><ProfileCard /></main>\n}\nfunction App() { return <Main /> }`, language: 'jsx', output: 'App\n└─ Main\n   └─ ProfileCard',
  happened: 'App renders Main. Main renders ProfileCard. React combines their returned elements into the visible page.',
  lines: ['ProfileCard owns the profile card markup.', 'Main includes ProfileCard as a child.', 'App is the top-level parent in this small example.', 'Removing ProfileCard from Main removes the card from this tree.'],
  deepDive: [{"title": "Data flow through the tree", "body": "Props travel from a parent to descendants. A child reports events through callbacks. Context can pass selected shared values through deep trees, but should not hide all data flow."}, {"title": "State placement", "body": "Keep state in the closest component that needs to own it. Lift it to a common parent when siblings share it. Too-high state causes broad rerenders and long prop paths."}, {"title": "Tree identity matters", "body": "Element type, position, and key determine whether React preserves state or creates a new component instance. Changing identity can reset child state, which can be useful when deliberate."}],
  useWhen: "Keep state in the nearest common owner. Pass values downward as props and callbacks upward; use Context when many distant descendants need the same stable value.",
  examples: [{"title": "Pass a value and change callback to a child", "explanation": "A second short example showing the same topic in another practical situation.", "language": "jsx", "code": "<Child value={selected} onChoose={setSelected} />", "output": "The child reads the current selected value and can request an update.", "happened": "Props send value down; a callback reports the user choice."}],
  compare: { leftTitle: 'Parent', rightTitle: 'Child', rows: [['Renders or passes data to another piece', 'Receives props from its parent'], ['Can arrange the page', 'Can focus on one reusable part']], diagram: 'App → Main → ProfileCard' },
  industry: 'Teams use component trees to split headers, forms, cards, and navigation into manageable pieces.', tip: 'Give components clear names that describe their UI job.',
  mistakes: ['Making one component responsible for the whole application.', 'Passing the same data through many levels when Context fits better.', 'Creating a component inside another component unnecessarily.'],
  exercises: [{ question: 'Draw a tree with App, Header, and Footer.', hint: 'Header and Footer can both be children of App.' }, { question: 'Make a Card component inside a List component.', hint: 'Render <Card /> from List.' }],
}
export default function ComponentTreeTopic() { return <StructuredLesson lesson={lesson}/> }
