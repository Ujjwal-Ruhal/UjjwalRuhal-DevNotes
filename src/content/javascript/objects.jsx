import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-objects.json'

export const metadata = content.metadata

export default function ObjectsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
