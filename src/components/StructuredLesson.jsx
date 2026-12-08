// What this file does: Renders a complete topic lesson from small content fields. Why we need it: New topics can share the same teaching order and remain easy to read. How it connects: Each topic file provides its own metadata and lesson data to this component.
import { useContext } from 'react'
import { Callout, CodeWithOutput, CommonMistakes, RealLifeExample, Section, TopicContext, TopicGlossary, TopicLayout } from './TopicParts.jsx'
import beginnerGuides from '../content/data/javascript/beginner-guides.json'
import reactBeginnerGuides from '../content/data/react/beginner-guides.json'

// Input: one lesson's teaching text, code, comparisons, and exercises. Output: the standard eight-part lesson. Failure: a missing optional live preview falls back to the expected output text.
export default function StructuredLesson({ lesson }) {
  const topic = useContext(TopicContext)
  const topicId = topic?.id
  const { title, intro, what, realLife, code, language, output, livePreview, happened, lines, deepDive = [], examples = [], compare, useWhen, industry, mistakes, exercises, referenceTable, readingSteps } = lesson
  const guide = topic?.category === 'react' ? reactBeginnerGuides[topicId] : beginnerGuides[topicId]
  return <TopicLayout title={title} intro={intro}>
    <Section title="1. What is it?"><p>{what}</p></Section>
    <TopicGlossary/>
    {guide && <Section title="Build the idea from the beginning"><p>{guide.idea}</p><ol className="explain-list">{guide.steps.map((step) => <li key={step}>{step}</li>)}</ol><p><strong>Check your understanding:</strong> {guide.check}</p></Section>}
    <RealLifeExample>{realLife}</RealLifeExample>
    <Section title="2. Code example + output"><CodeWithOutput code={code} language={language || 'javascript'} output={output} livePreview={livePreview} happened={happened}/></Section>
    {examples.length > 0 && <Section title="More examples"><div className="more-examples">{examples.map((example) => <div className="more-example" key={example.title}><h3>{example.title}</h3><p>{example.explanation}</p><CodeWithOutput code={example.code} language={example.language || language || 'javascript'} output={example.output} happened={example.happened}/></div>)}</div></Section>}
    <Section title="3. Line by line"><ul className="explain-list">{lines.map((line) => <li key={line}>{line}</li>)}</ul></Section>
    {deepDive.length > 0 && <Section title="Go deeper"><div className="deep-dive">{deepDive.map((item) => <div key={item.title}><h3>{item.title}</h3><p>{item.body}</p></div>)}</div></Section>}
    {referenceTable && <Section title={referenceTable.title}><div className="table-wrap"><table className="compare-table symbols-table"><thead><tr>{referenceTable.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{referenceTable.rows.map((row, index) => <tr key={`${row[0]}-${index}`}>{row.map((cell, cellIndex) => <td key={`${cellIndex}-${cell}`}>{cellIndex === 0 || cellIndex === row.length - 1 ? <code>{cell}</code> : cell}</td>)}</tr>)}</tbody></table></div></Section>}
    {readingSteps?.length > 0 && <Section title="How to read a line of code"><ol className="explain-list">{readingSteps.map((step) => <li key={step}>{step}</li>)}</ol></Section>}
    <Section title="4. Compare & picture"><table className="compare-table"><thead><tr><th>{compare.leftTitle}</th><th>{compare.rightTitle}</th></tr></thead><tbody>{compare.rows.map((row) => <tr key={row[0]}><td>{row[0]}</td><td>{row[1]}</td></tr>)}</tbody></table><pre className="diagram">{compare.diagram}</pre></Section>
    {useWhen && <Section title="Which form should I use?"><p>{useWhen}</p></Section>}
    <Section title="5. In real projects"><p>{industry}</p><Callout>{lesson.tip}</Callout></Section>
    <CommonMistakes items={mistakes}/>
  </TopicLayout>
}
