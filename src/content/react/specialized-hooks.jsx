import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-specialized-hooks.json'

export const metadata = content.metadata

export default function SpecializedHooksLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
