import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-axios.json'

export const metadata = content.metadata

export default function AxiosLesson() {
  return <StructuredLesson lesson={content.lesson}/>
}
