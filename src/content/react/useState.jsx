// What this file does: Teaches React state with a tiny counter. Why we need it: State is the basic way a component remembers changing information. How it connects: The topic registry finds this file automatically.
import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-use-state.json'

export const metadata = content.metadata

export default function UseStateTopic() {
  return <StructuredLesson lesson={content.lesson}/>
}
