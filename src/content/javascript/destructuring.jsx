import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-destructuring.json'

export const metadata = content.metadata

export default function DestructuringLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
