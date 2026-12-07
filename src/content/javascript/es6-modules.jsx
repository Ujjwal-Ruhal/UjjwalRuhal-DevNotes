// What this file does: Teaches named and default ES module exports. Why we need it: Modules let projects split code into reusable files. How it connects: The topic registry discovers this lesson from its folder.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'js-es6-modules', title: 'ES6 modules: import & export', category: 'javascript', order: 21, tags: ['modules', 'import', 'export', 'javascript'] }
const lesson = {
  title: 'ES6 modules: import & export', intro: 'Modules let one JavaScript file share values with another file.',
  what: 'An export makes a value available outside its file. An import brings that value into another file. (Module = a separate code file.)',
  realLife: 'A kitchen has separate recipe cards. One card can refer to a sauce recipe stored on another card.',
  code: `// math.js\nexport function add(a, b) {\n  return a + b\n}\n\n// main.js\nimport { add } from './math.js'\nconsole.log(add(2, 3))`, language: 'javascript', output: '5',
  happened: 'math.js exports the function named add. main.js imports that same name, calls it with 2 and 3, then prints the returned sum.',
  lines: ['export makes add available to other files.', "'./math.js' tells the import where to find the file.", 'add(2, 3) is the input; the function returns 5.', 'Without export/import, the other file cannot use this name.'],
  deepDive: [{"title": "Named and default exports", "body": "A module may export multiple named values and at most one default export. Named imports use the exported name; a default import can choose a local name. Keep exports intentional so dependencies are easy to trace."}, {"title": "Module scope and evaluation", "body": "Each module has its own top-level scope and is evaluated once per module URL in a runtime. Imports are live read-only bindings, not copied variable snapshots."}, {"title": "Static imports and dynamic imports", "body": "Static import declarations are resolved by the module system and support tooling such as tree shaking. import() returns a Promise and can load code on demand, which is useful for route splitting."}],
  examples: [{"title": "Use a named export for several utilities", "explanation": "Named exports are useful when one module exposes multiple clearly named values.", "code": "// math.js\nexport const double = (value) => value * 2\n\n// app.js\nimport { double } from './math.js'\nconsole.log(double(4))", "output": "8", "happened": "math.js exports double by name and app.js imports that same named binding."}],
  useWhen: "Use named exports for multiple utilities and explicit imports; use a default export when a module has one clear primary value. Use dynamic import() for code loaded on demand.",
  compare: { leftTitle: 'Named export', rightTitle: 'Default export', rows: [['Can export several values from one file', 'One default value per file'], ['Import with the same name in braces', 'Choose a local name without braces']], diagram: 'math.js --export add--> main.js --import { add }--> use add()' },
  industry: 'Teams split features into modules so code stays organized and pieces can be reused.', tip: 'Keep a module focused on one related job.',
  mistakes: ['Forgetting braces around a named import.', 'Using the wrong relative file path.', 'Changing the export name but not the import name.'],
  exercises: [{ question: 'Export a function called multiply from math.js.', hint: 'Add the export keyword before the function.' }, { question: 'Import multiply in main.js and use it.', hint: "Use import { multiply } from './math.js'." }],
}
export default function Es6ModulesTopic() { return <StructuredLesson lesson={lesson}/> }
