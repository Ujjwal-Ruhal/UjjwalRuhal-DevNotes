import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-fragments.json'

export const metadata = content.metadata

export default function FragmentsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
