import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-event-handling.json'

export const metadata = content.metadata

export default function EventHandlingLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
