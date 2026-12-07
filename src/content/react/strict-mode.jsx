import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-strict-mode.json'

export const metadata = content.metadata

export default function StrictModeLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
