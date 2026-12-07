import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-promises.json'

export const metadata = content.metadata

export default function PromisesLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
