import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-optional-chaining.json'

export const metadata = content.metadata

export default function OptionalChainingLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
