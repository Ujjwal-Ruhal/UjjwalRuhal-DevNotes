import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-arrays.json'

export const metadata = content.metadata

export default function ArraysLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
