// What this file does: Shows how an array can become a list of React elements. Why we need it: Most real pages render repeated data. How it connects: The automatic topic registry imports this lesson.
import StructuredLesson from '../../components/StructuredLesson.jsx'
import content from '../data/react/react-map-data.json'

export const metadata = content.metadata

export default function MapDataTopic() {
  return <StructuredLesson lesson={content.lesson}/>
}
