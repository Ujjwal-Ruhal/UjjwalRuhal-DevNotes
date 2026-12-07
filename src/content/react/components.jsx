import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-components.json'

export const metadata = content.metadata

export default function ComponentsLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
