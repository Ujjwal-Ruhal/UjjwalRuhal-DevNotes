import WebFundamentalsLesson from '../../components/WebFundamentalsLesson.jsx'
import fundamentals from '../data/web-fundamentals.json'

export const metadata = fundamentals.topicMetadata['html-head-metadata']

export default function HtmlHeadMetadata() {
  return <WebFundamentalsLesson id="html-head-metadata"/>
}
