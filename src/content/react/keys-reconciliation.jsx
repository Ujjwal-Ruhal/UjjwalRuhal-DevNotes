import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-keys-reconciliation.json'

export const metadata = content.metadata

export default function KeysReconciliationLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
