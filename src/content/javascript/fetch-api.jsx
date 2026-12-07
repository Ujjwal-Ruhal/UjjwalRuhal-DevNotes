import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-fetch-api.json'

export const metadata = content.metadata

export default function FetchApiLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
