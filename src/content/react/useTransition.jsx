import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-use-transition.json'

export const metadata = content.metadata

export default function UseTransitionLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
