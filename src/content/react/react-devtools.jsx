import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-devtools.json'

export const metadata = content.metadata

export default function ReactDevtoolsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
