import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-custom-hooks.json'

export const metadata = content.metadata

export default function CustomHooksLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
