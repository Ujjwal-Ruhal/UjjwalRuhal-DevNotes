import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-spread-rest.json'

export const metadata = content.metadata

export default function SpreadRestLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
