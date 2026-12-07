import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-navlink.json'

export const metadata = content.metadata

export default function NavlinkLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
