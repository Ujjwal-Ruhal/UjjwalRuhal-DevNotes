// What this file does: Shows how React handles a button click. Why we need it: User actions need to call functions that update the page. How it connects: This file is a standalone topic discovered by the registry.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'react-event-handling', title: 'Event handling', category: 'react', order: 7, tags: ['event', 'click', 'onClick', 'react'] }
const lesson = {
  title: 'Event handling', intro: 'React event props connect user actions to functions.',
  what: 'Use camelCase event names such as onClick and pass a function. React calls that function when the event happens.',
  realLife: 'A doorbell button is connected to a chime. Pressing the button triggers the chime.',
  code: `function GreetingButton() {\n  function sayHello() {\n    alert('Hello!')\n  }\n  return <button onClick={sayHello}>Say hello</button>\n}`, language: 'jsx', output: 'Clicking the button shows “Hello!”',
  livePreview: `<button id="hello">Say hello</button><p id="message">Nothing yet</p><script>document.getElementById('hello').addEventListener('click',()=>{document.getElementById('message').textContent='Hello!'})</script>`,
  happened: 'onClick receives the function itself. React waits for a click, then calls it. The preview runs an equivalent small DOM example inside a sandboxed iframe.',
  lines: ['sayHello is a function to run later.', 'onClick is React’s click-event prop.', 'Passing sayHello does not call it during render.', 'Writing sayHello() would call it immediately while rendering.'],
  deepDive: [{"title": "Pass the function, do not call it", "body": "onClick={save} gives React the handler to run later. onClick={save()} calls it during render and passes its return value instead."}, {"title": "Events receive an event object", "body": "The event contains target/currentTarget, keyboard or pointer details, and methods such as preventDefault. Use currentTarget for the element that owns the handler; target may be a nested child."}, {"title": "Keep interaction work in handlers", "body": "A user click should trigger its work in the event handler. Effects are for synchronization with external systems, not for detecting that a click happened after storing another state flag."}],
  examples: [{"title": "Pass a value to a click handler", "explanation": "Wrap the call so it runs after the click and receives the current topic ID.", "language": "jsx", "code": "function TopicButton({ topicId, onOpen }) {\n  return <button onClick={() => onOpen(topicId)}>Open lesson</button>\n}", "output": "Clicking calls onOpen with topicId.", "happened": "React receives the arrow function during render and calls it after a click."}],
  useWhen: "Pass a handler reference when no arguments are needed; wrap it in an arrow when passing arguments. Use React event props inside components and native listeners for external integrations.",
  compare: { leftTitle: 'Pass a function', rightTitle: 'Call a function', rows: [['onClick={sayHello} waits for a click', 'onClick={sayHello()} runs during render'], ['Correct for event handlers', 'Usually causes an unwanted early action']], diagram: 'click → React calls sayHello → message appears' },
  industry: 'Click, submit, change, and keyboard events power forms, menus, and buttons.', tip: 'Keep event functions small; move complex work into named helper functions.',
  mistakes: ['Using lowercase onclick instead of onClick.', 'Adding parentheses and triggering the action during render.', 'Forgetting to pass the event or needed value to a handler.'],
  exercises: [{ question: 'Make a button that changes a message.', hint: 'Pass a handler function to onClick.' }, { question: 'Log the typed text when an input changes.', hint: 'Use onChange and read event.target.value.' }],
}
export default function EventHandlingTopic() { return <StructuredLesson lesson={lesson}/> }
