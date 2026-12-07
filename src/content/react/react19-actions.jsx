import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-19-actions.json'

export const metadata = content.metadata

export default function React19ActionsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
