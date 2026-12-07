import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-component-tree.json'

export const metadata = content.metadata

export default function ComponentTreeLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
