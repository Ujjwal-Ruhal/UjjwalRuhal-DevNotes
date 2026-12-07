import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-loops.json'

export const metadata = content.metadata

export default function LoopsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
