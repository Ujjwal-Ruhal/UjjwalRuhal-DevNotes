import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-suspense-lazy.json'

export const metadata = content.metadata

export default function SuspenseLazyLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
