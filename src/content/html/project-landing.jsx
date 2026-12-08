import WebFundamentalsLesson from '../../components/WebFundamentalsLesson.jsx'
import fundamentals from '../data/web-fundamentals.json'

export const metadata = fundamentals.topicMetadata['html-project-landing']

export default function HtmlProjectLanding() {
  return <WebFundamentalsLesson id="html-project-landing" />
}
