import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-forms.json'

export const metadata = content.metadata

export default function FormsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
