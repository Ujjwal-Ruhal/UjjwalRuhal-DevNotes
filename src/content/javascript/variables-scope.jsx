import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/javascript/js-variables-scope.json'

export const metadata = content.metadata

export default function VariablesScopeLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
