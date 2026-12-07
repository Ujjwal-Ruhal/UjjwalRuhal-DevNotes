import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-browser-events.json'

export const metadata = content.metadata

export default function BrowserEventsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
