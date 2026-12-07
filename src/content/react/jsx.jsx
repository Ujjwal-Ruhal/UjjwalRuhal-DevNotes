import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-jsx.json'

export const metadata = content.metadata

export default function JsxLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
