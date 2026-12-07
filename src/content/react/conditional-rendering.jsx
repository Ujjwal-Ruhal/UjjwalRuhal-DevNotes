import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-conditional-rendering.json'

export const metadata = content.metadata

export default function ConditionalRenderingLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
