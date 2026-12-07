import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-testing.json'

export const metadata = content.metadata

export default function TestingLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
