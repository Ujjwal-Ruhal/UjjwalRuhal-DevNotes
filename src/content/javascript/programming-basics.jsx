import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-programming-basics.json'

export const metadata = content.metadata

export default function ProgrammingBasicsTopic() {
  return <StructuredLesson lesson={content.lesson}/>
}
