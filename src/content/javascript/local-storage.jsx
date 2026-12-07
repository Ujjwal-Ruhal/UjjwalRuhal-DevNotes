import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-local-storage.json'

export const metadata = content.metadata

export default function LocalStorageLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
