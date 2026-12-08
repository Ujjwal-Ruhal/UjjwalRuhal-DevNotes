import WebFundamentalsLesson from '../../components/WebFundamentalsLesson.jsx'
import fundamentals from '../data/web-fundamentals.json'

export const metadata = fundamentals.topicMetadata['html-project-profile']

export default function HtmlProjectProfile() {
  return <WebFundamentalsLesson id="html-project-profile" />
}
