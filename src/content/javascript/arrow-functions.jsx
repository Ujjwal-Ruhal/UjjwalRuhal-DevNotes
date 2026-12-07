import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-arrow-functions.json'

export const metadata = content.metadata

export default function ArrowFunctionsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
