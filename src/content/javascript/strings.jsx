import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-strings.json'

export const metadata = content.metadata

export default function StringsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
