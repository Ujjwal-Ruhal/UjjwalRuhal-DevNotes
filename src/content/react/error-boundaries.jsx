import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-error-boundaries.json'

export const metadata = content.metadata

export default function ErrorBoundariesLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
