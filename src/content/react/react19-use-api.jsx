import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-19-use-api.json'

export const metadata = content.metadata

export default function React19UseApiLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
