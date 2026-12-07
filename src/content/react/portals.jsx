import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-portals.json'

export const metadata = content.metadata

export default function PortalsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
