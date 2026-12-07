import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-class-vs-functional.json'

export const metadata = content.metadata

export default function ClassVsFunctionalLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
