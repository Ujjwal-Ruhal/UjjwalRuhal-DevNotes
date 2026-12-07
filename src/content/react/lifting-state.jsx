import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-lifting-state.json'

export const metadata = content.metadata

export default function LiftingStateLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
