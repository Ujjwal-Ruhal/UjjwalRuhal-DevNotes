import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-performance.json'

export const metadata = content.metadata

export default function PerformanceLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
