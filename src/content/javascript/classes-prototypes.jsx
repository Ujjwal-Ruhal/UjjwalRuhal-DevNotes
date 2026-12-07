import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-classes-prototypes.json'

export const metadata = content.metadata

export default function ClassesPrototypesLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
