// What this file does: Teaches array and object destructuring. Why we need it: Destructuring reads values from data with less repeated code. How it connects: The registry discovers each topic component by file.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'js-destructuring', title: 'Destructuring', category: 'javascript', order: 13, tags: ['object', 'array', 'destructure', 'javascript'] }
const lesson = {
  title: 'Destructuring', intro: 'Destructuring pulls values out of arrays or objects into variables.',
  what: 'Array destructuring uses position. Object destructuring uses property names. It is a shorter way to read values from structured data.',
  realLife: 'When unpacking a lunch box, you take the sandwich and fruit out into separate places you can reach easily.',
  code: `const user = { name: 'Asha', city: 'Pune' }\nconst { name, city } = user\n\nconst colors = ['green', 'blue']\nconst [firstColor] = colors\nconsole.log(name, city, firstColor)`, language: 'javascript', output: 'Asha Pune green',
  happened: 'The braces read the name and city properties. The square brackets read the first array item by its position.',
  lines: ['The object is the input source for name and city.', 'The property labels become local variable names.', 'The array value firstColor comes from position zero.', 'A missing property or position becomes undefined unless you provide a default.'],
  deepDive: [{"title": "Destructuring reads values", "body": "Object destructuring uses property names; array destructuring uses positions. It assigns values into new local bindings and does not remove or modify properties in the source."}, {"title": "Defaults are for undefined", "body": "A destructuring default applies when a value is undefined or absent, but not when it is null. Nested patterns can throw if a parent object is missing, so provide a safe parent default or validate first."}, {"title": "Renaming and rest", "body": "Use { title: heading } to read title into a local name heading. A rest pattern collects remaining enumerable properties into a new shallow object; nested values remain shared references."}],
  examples: [{"title": "Rename a property while reading it", "explanation": "Destructuring can give a long or conflicting property a clearer local name.", "code": "const response = { data: ['Props', 'State'] }\nconst { data: topics } = response\nconsole.log(topics.length)", "output": "2", "happened": "The property data is assigned to a local variable named topics."}],
  useWhen: "Use destructuring when it makes known properties or positions easier to read; use direct property access when only one occasional field is needed or the pattern would hide where data comes from.",
  compare: { leftTitle: 'Object destructuring', rightTitle: 'Array destructuring', rows: [['Matches property names', 'Matches item positions'], ['Order does not matter', 'Order matters']], diagram: 'object.name → name     array[0] → firstColor' },
  industry: 'Destructuring is common when reading API responses, component props, and configuration objects.', tip: 'Use clear variable names so readers know what each extracted value means.',
  mistakes: ['Using an array position to read an object.', 'Expecting an object variable name to work when its property name differs.', 'Forgetting a default for an optional value.'],
  exercises: [{ question: 'Read the title property from a book object.', hint: 'Use const { title } = book.' }, { question: 'Get the second item from an array.', hint: 'The second position has index 1.' }],
}
export default function DestructuringTopic() { return <StructuredLesson lesson={lesson}/> }
