import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-functions.json'

export const metadata = content.metadata

export default function FunctionsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
