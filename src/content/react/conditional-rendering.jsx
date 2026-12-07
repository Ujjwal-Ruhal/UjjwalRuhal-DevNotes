// What this file does: Teaches conditional rendering in React. Why we need it: Pages show different content for loading, empty, error, and signed-in states. How it connects: The registry finds this topic file without a manual import.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'react-conditional-rendering', title: 'Conditional rendering', category: 'react', order: 8, tags: ['condition', 'ternary', 'render', 'react'] }
const lesson = {
  title: 'Conditional rendering', intro: 'A condition can choose which UI React displays.',
  what: 'Use normal JavaScript conditions inside a component. A ternary chooses between two values; && shows something only when the left value is true.',
  realLife: 'A traffic light shows “stop” when red and “go” when green.',
  code: `function Welcome({ signedIn }) {\n  return signedIn\n    ? <p>Welcome back</p>\n    : <button>Sign in</button>\n}`, language: 'jsx', output: 'signedIn = true  →  Welcome back\nsignedIn = false →  Sign in button',
  happened: 'React checks signedIn. A true value returns the paragraph; false returns the button.',
  lines: ['signedIn is an input prop and should be a boolean.', 'The question mark starts the true choice.', 'The colon separates the false choice.', 'Without the condition, both choices would not be selected by this expression.'],
  deepDive: [{"title": "Conditions produce UI values", "body": "A component can use if/else before return, a ternary inside JSX, or && for a simple optional element. Each expression should produce a valid React child."}, {"title": "The zero gotcha", "body": "The expression count && <p>Items</p> renders 0 when count is zero, because && returns an operand. Use count > 0 && ... or a ternary when zero should render nothing."}, {"title": "Unmounting resets local state", "body": "Switching between different component types or returning null removes a subtree. When it mounts again, its local state starts over. If state should survive, keep the component mounted or lift the value."}],
  useWhen: "Use && for optional content that should disappear when false, and a ternary when both outcomes need distinct visible UI. Avoid count && when zero could appear.",
  examples: [{"title": "Choose loading or results UI", "explanation": "A second short example showing the same topic in another practical situation.", "language": "jsx", "code": "return isLoading ? <p>Loading…</p> : <Results items={items} />", "output": "One branch appears based on isLoading.", "happened": "The ternary is an expression that returns one of two UI values."}],
  compare: { leftTitle: 'Ternary', rightTitle: '&& condition', rows: [['Chooses one of two results', 'Shows one result only when true'], ['Good for either/or UI', 'Good for optional small UI']], diagram: 'condition ? true UI : false UI' },
  industry: 'Conditions show loaders, empty states, permissions, and account-specific controls.', tip: 'Handle loading, success, and error states clearly when data comes from a server.',
  mistakes: ['Using && with a number that may be zero and accidentally showing 0.', 'Making nested ternaries too hard to read.', 'Checking a string when the prop is meant to be a boolean.'],
  exercises: [{ question: 'Show “Loading…” while loading is true.', hint: 'Use loading && <p>Loading…</p>.' }, { question: 'Show an empty message or a results list.', hint: 'Use a ternary based on whether results.length is zero.' }],
}
export default function ConditionalRenderingTopic() { return <StructuredLesson lesson={lesson}/> }
