import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-json.json'

export const metadata = content.metadata

export default function JsonLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
