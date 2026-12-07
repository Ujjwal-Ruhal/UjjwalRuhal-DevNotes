import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-accessibility.json'

export const metadata = content.metadata

export default function AccessibilityLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
