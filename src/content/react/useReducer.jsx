import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-use-reducer.json'

export const metadata = content.metadata

export default function UseReducerLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
