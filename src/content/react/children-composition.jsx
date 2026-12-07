import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-children-composition.json'

export const metadata = content.metadata

export default function ChildrenCompositionLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
