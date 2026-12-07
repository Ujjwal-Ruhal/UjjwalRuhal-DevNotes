import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-es6-modules.json'

export const metadata = content.metadata

export default function Es6ModulesLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
