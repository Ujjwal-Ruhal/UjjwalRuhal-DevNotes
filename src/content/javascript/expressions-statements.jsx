// What this file does: Distinguishes expressions from statements. Why we need it: This difference helps explain where JavaScript values can be used. How it connects: The topic registry finds this file automatically.
import StructuredLesson from '../../components/StructuredLesson.jsx'
export const metadata = { id: 'js-expressions-statements', title: 'Expressions vs statements', category: 'javascript', order: 6, tags: ['expression', 'statement', 'javascript'] }
const lesson = {
  title: 'Expressions vs statements', intro: 'An expression makes a value; a statement performs an instruction.',
  what: 'A number, function call, or calculation can be an expression (value-producing code). A variable declaration or if block is a statement (an instruction). Some modern syntax lets expressions appear inside other expressions.',
  realLife: 'A recipe instruction is a statement. The amount “two cups” is a value you can use inside that instruction.',
  code: `const price = 10 + 2\nconst label = price > 10 ? 'high' : 'low'\nconsole.log(label)`, language: 'javascript', output: 'high',
  happened: '10 + 2 is an expression that produces 12. The ternary expression checks whether price is above 10 and produces the text high.',
  lines: ['const price = ... is a declaration statement.', '10 + 2 is the value-producing expression on its right side.', 'The ternary expression returns one of two strings.', 'Without the value expression, label has nothing useful to store.'],
  deepDive: [{"title": "Expressions have values", "body": "A literal, variable read, function call, or arithmetic operation is an expression because it produces a value. Expressions can be placed in assignments, returns, arguments, and JSX braces."}, {"title": "Statements control execution", "body": "Declarations, loops, and if blocks are statements. They perform actions or control which code runs, but are not generally interchangeable with values in an expression position."}, {"title": "Use the right form", "body": "A ternary is an expression for choosing one of two values. An if/else statement is clearer for multiple steps or side effects. Avoid compressing complex control flow into nested expressions."}],
  examples: [{"title": "Choose a value with a ternary", "explanation": "A ternary is an expression, so it can be assigned or returned directly.", "code": "const score = 75\nconst result = score >= 60 ? 'Pass' : 'Retry'\nconsole.log(result)", "output": "Pass", "happened": "The condition is true, so the expression evaluates to Pass."}],
  useWhen: "Use expressions such as a ternary when you need a value; use if/else statements when each branch performs multiple steps or side effects.",
  compare: { leftTitle: 'Expression', rightTitle: 'Statement', rows: [['Produces a value', 'Carries out an instruction'], ['Can often be placed inside another expression', 'Usually stands on its own']], diagram: 'expression → value     statement → action' },
  industry: 'Understanding expressions helps with JSX braces, callbacks, and deciding what a function should return.', tip: 'When unsure, ask: “Can this piece of code be used as a value?”',
  mistakes: ['Calling every line a statement.', 'Expecting an if statement to produce a value.', 'Forgetting a function needs return to send a value back.'],
  exercises: [{ question: 'Find the expression that returns 15.', hint: 'Look for the addition that evaluates to 15.' }, { question: 'Write a ternary expression for pass or retry.', hint: 'Use score >= 50 ? ... : ...' }],
}
export default function ExpressionsStatementsTopic() { return <StructuredLesson lesson={lesson}/> }
