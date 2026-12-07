import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-map-set.json'

export const metadata = content.metadata

export default function MapSetLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
