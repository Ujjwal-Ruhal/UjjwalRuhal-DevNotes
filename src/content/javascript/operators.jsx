import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-operators.json'

export const metadata = content.metadata

export default function OperatorsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
