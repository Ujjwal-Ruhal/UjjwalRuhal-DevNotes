import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-conditionals.json'

export const metadata = content.metadata

export default function ConditionalsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
