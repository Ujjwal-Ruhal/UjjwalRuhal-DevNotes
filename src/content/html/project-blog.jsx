import WebFundamentalsLesson from '../../components/WebFundamentalsLesson.jsx'
import fundamentals from '../data/web-fundamentals.json'

export const metadata = fundamentals.topicMetadata['html-project-blog']

export default function HtmlProjectBlog() {
  return <WebFundamentalsLesson id="html-project-blog" />
}
