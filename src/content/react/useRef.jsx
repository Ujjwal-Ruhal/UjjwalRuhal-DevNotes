import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-use-ref.json'

export const metadata = content.metadata

export default function UseRefLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
