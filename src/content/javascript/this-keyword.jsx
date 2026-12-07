import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-this-keyword.json'

export const metadata = content.metadata

export default function ThisKeywordLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
