import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-closures.json'

export const metadata = content.metadata

export default function ClosuresLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
