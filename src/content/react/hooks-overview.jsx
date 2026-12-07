import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-hooks-overview.json'

export const metadata = content.metadata

export default function HooksOverviewLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
