import WebFundamentalsLesson from '../../components/WebFundamentalsLesson.jsx'
import fundamentals from '../data/web-fundamentals.json'

export const metadata = fundamentals.topicMetadata['html-project-resume']

export default function HtmlProjectResume() {
  return <WebFundamentalsLesson id="html-project-resume" />
}
