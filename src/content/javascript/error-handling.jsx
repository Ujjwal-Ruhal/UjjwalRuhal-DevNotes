import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-error-handling.json'

export const metadata = content.metadata

export default function ErrorHandlingLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
