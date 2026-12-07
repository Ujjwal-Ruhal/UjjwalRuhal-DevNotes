// What this file does: Teaches props with a reusable greeting component. Why we need it: Props let components receive information from a parent. How it connects: The topic registry discovers this file without a manual import.
import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-props.json'

export const metadata = content.metadata

export default function PropsTopic() {
  return <StructuredLesson lesson={content.lesson}/>
}
