import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-use-effect.json'

export const metadata = content.metadata

export default function UseEffectLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
