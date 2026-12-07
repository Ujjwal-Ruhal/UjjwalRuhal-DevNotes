// What this file does: Shows spread and rest syntax. Why we need it: The same three dots can expand values or collect remaining inputs. How it connects: The registry imports this file as a lesson.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'js-spread-rest', title: 'Spread and rest', category: 'javascript', order: 14, tags: ['spread', 'rest', 'array', 'function', 'javascript'] }
const lesson = {
  title: 'Spread and rest', intro: 'The `...` syntax expands items in one place and gathers items in another.',
  what: 'Spread expands an array or object into parts. Rest gathers remaining values into an array or object. The surrounding syntax tells you which meaning it has.',
  realLife: 'Spread is like laying all cards from a stack on a table. Rest is like collecting leftover cards into one pile.',
  code: `const oldColors = ['blue', 'green']\nconst colors = [...oldColors, 'gold']\n\nfunction showFirst(first, ...others) {\n  return [first, others.length]\n}\nconsole.log(colors, showFirst('a', 'b', 'c'))`, language: 'javascript', output: "['blue', 'green', 'gold'] ['a', 2]",
  happened: 'Array spread copies the old items before adding gold. In the function parameters, rest gathers all arguments after first into others.',
  lines: ['oldColors is the source array.', 'The first ... expands each old item into the new array.', 'The parameter ...others gathers extra function inputs.', 'Without spread, colors would contain the old array as one nested item.'],
  deepDive: [{"title": "Spread copies one level", "body": "Array and object spread create shallow copies. Nested objects are still shared references, so copy each level that must change."}, {"title": "Rest gathers remaining values", "body": "In parameters and destructuring, ...rest collects remaining arguments or properties into an array or object. It must appear at the end of its pattern."}, {"title": "Argument and object behavior", "body": "Array spread can pass elements as function arguments. Object spread copies enumerable own properties, and later properties override earlier ones. Be explicit about override order."}],
  examples: [{"title": "Gather remaining function inputs", "explanation": "Rest parameters collect extra arguments into an array.", "code": "function sum(first, ...others) {\n  return first + others.reduce((total, value) => total + value, 0)\n}\nconsole.log(sum(2, 3, 4))", "output": "9", "happened": "first receives 2 and others contains [3, 4]."}],
  useWhen: "Use spread where values are being supplied or copied; use rest in a parameter or destructuring pattern to gather the remaining values. Both are shallow for nested objects.",
  compare: { leftTitle: 'Spread', rightTitle: 'Rest', rows: [['Expands items where values are used', 'Collects values where inputs are named'], ['Often used in arrays and objects', 'Often used in function parameters']], diagram: '...array → expands     function(first, ...rest) → gathers' },
  industry: 'Spread helps create updated arrays and objects without mutating the original data.', tip: 'Spread makes a shallow copy: nested objects inside are still shared references.',
  mistakes: ['Calling spread a deep copy.', 'Putting rest before another function parameter.', 'Confusing spread at a call site with rest in a parameter list.'],
  exercises: [{ question: 'Make a new array with one extra fruit.', hint: 'Use [...fruits, newFruit].' }, { question: 'Write a function that accepts any number of scores.', hint: 'Add ...scores as the last parameter.' }],
}
export default function SpreadRestTopic() { return <StructuredLesson lesson={lesson}/> }
