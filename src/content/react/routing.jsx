import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-routing.json'

export const metadata = content.metadata

export default function RoutingLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
