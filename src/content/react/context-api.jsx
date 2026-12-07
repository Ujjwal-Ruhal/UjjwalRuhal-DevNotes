import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-context-api.json'

export const metadata = content.metadata

export default function ContextApiLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
