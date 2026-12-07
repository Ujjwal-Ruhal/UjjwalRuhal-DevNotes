import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-async-await.json'

export const metadata = content.metadata

export default function AsyncAwaitLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
