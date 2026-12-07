import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-regular-expressions.json'

export const metadata = content.metadata

export default function RegularExpressionsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
