import WebFundamentalsLesson from '../../components/WebFundamentalsLesson.jsx'
import fundamentals from '../data/web-fundamentals.json'

export const metadata = fundamentals.topicMetadata['html-document-structure']

export default function HtmlDocumentStructure() {
  return <WebFundamentalsLesson id="html-document-structure"/>
}
