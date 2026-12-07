import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-expressions-statements.json'

export const metadata = content.metadata

export default function ExpressionsStatementsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
