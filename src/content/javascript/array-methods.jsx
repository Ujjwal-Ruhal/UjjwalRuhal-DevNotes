import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-array-methods.json'

export const metadata = content.metadata

export default function ArrayMethodsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
