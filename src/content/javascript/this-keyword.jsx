// What this file does: Explains how the this keyword gets its value. Why we need it: Object methods often use this to read other properties on the same object. How it connects: This topic file is picked up automatically.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'js-this-keyword', title: 'The this keyword', category: 'javascript', order: 15, tags: ['this', 'object', 'method', 'javascript'] }
const lesson = {
  title: 'The this keyword', intro: 'In a regular method call, `this` points to the object before the dot.',
  what: 'The value of this depends on how a regular function is called. In person.greet(), the object before the dot is person. (Call site = the place where a function is called.)',
  realLife: 'A person saying “my name” means a different person depending on who is speaking.',
  code: `const person = {\n  name: 'Mira',\n  greet() {\n    return \`Hi, \${this.name}\`\n  },\n}\nconsole.log(person.greet())`, language: 'javascript', output: 'Hi, Mira',
  happened: 'The call person.greet() sets this to person. The method reads person.name and returns the greeting.',
  lines: ['person stores a name and a method.', 'Calling greet through person sets this to person.', 'this.name reads Mira from that object.', 'If you call the method without its object, this may be different or undefined in strict mode.'],
  deepDive: [{"title": "this is set by the call form", "body": "For an ordinary function, this usually depends on how it is called: object.method() supplies object as this, while an unbound call does not. Strict mode leaves an unbound this undefined."}, {"title": "Arrow functions capture this", "body": "An arrow reads this lexically from where it was created; call-site changes do not bind a new receiver. This is useful in callbacks but means an arrow cannot provide its own method receiver."}, {"title": "Prefer explicit inputs when unclear", "body": "Passing needed data as parameters often makes behavior easier to understand than relying on dynamic this. bind can create a function with a fixed receiver when legacy APIs require it."}],
  examples: [{"title": "Use this in an object method", "explanation": "A regular method is suitable when behavior reads data from its owning object.", "code": "const user = { name: 'Mina', greet() { return `Hello, ${this.name}` } }\nconsole.log(user.greet())", "output": "Hello, Mina", "happened": "The call form user.greet() makes this refer to user."}],
  useWhen: "Use a regular object method when it needs this from its owner; use an arrow callback when it should keep this from the surrounding scope. Pass explicit parameters when receiver behavior is unclear.",
  compare: { leftTitle: 'Regular method', rightTitle: 'Arrow function', rows: [['Gets this from the call site', 'Uses this from its surrounding scope'], ['Good for object methods', 'Good for callbacks that keep outer this']], diagram: 'person.greet() → this is person → this.name is Mira' },
  industry: 'This appears in object methods, older class code, and event systems. React function components usually use hooks instead.', tip: 'For object methods that read object fields, a regular method is usually clearest.',
  mistakes: ['Assuming this always means the file or function.', 'Detaching a method and expecting it to keep its object.', 'Using an arrow method when a method needs its own this.'],
  exercises: [{ question: 'Add a method that returns the person’s age.', hint: 'Read this.age inside the method.' }, { question: 'Call a method through its object.', hint: 'Use person.methodName().' }],
}
export default function ThisKeywordTopic() { return <StructuredLesson lesson={lesson}/> }
