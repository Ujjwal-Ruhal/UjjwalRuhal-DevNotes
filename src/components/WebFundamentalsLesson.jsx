// Shared lesson renderer for the HTML and CSS learning paths.
import fundamentalsContent from '../content/data/web-fundamentals.json';
import beginnerGuides from '../content/data/html-css-beginner.json';
const { lessons, topicTerms, codeWalkthroughs, deepExplanations } = fundamentalsContent;
import {
  TopicLayout,
  Section,
  RealLifeExample,
  CodeWithOutput,
  CommonMistakes,
} from "./TopicParts.jsx";



export default function WebFundamentalsLesson({ id }) {
  const lesson = lessons[id];
  const beginnerGuide = beginnerGuides[id];
  if (!lesson) return null;
  return (
    <TopicLayout title={lesson.title} intro={lesson.intro}>
      <Section title="1. What is it?">
        <p>{lesson.what}</p>
        <RealLifeExample>{lesson.realLife}</RealLifeExample>
      </Section>
      {lesson.concepts?.length > 0 && <Section title="Topic breakdown">
        <div className="more-examples">
          {lesson.concepts.map((concept) => <article className="more-example" key={concept.title}>
            <h3>{concept.title}</h3>
            <p>{concept.explanation}</p>
          </article>)}
        </div>
      </Section>}
      {lesson.projectSteps?.length > 0 && <Section title="Project build order">
        <ol className="explain-list">{lesson.projectSteps.map((step) => <li key={step}>{step}</li>)}</ol>
      </Section>}
      {beginnerGuide && <Section title="Build the idea from the beginning"><p>{beginnerGuide.idea}</p><ol className="explain-list">{beginnerGuide.steps.map((step) => <li key={step}>{step}</li>)}</ol><p><strong>Check your understanding:</strong> {beginnerGuide.check}</p></Section>}
      <Section title="2. Example + output">
        <CodeWithOutput
          code={lesson.code}
          output={lesson.output}
          happened={lesson.happened}
          language={id.startsWith("html-") ? "markup" : "css"}
        />
      </Section>
      <Section title="How the main example works">
        <ol className="explain-list">
          {codeWalkthroughs[id].map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Section>
      <Section title="More examples">
        <div className="more-examples">
          {lesson.examples.map((example) => (
            <div className="more-example" key={example.title}>
              <h3>{example.title}</h3>
              <p>{example.body}</p>
              <CodeWithOutput
                code={example.code}
                output={example.output}
                happened={example.happened}
                language={id.startsWith("html-") ? "markup" : "css"}
              />
            </div>
          ))}
        </div>
      </Section>
      {lesson.referenceTable && <Section title={lesson.referenceTable.title}><div className="table-wrap"><table className="compare-table"><thead><tr>{lesson.referenceTable.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{lesson.referenceTable.rows.map((row, index) => <tr key={`${row[0]}-${index}`}>{row.map((cell, cellIndex) => <td key={`${cellIndex}-${cell}`}>{cellIndex === 0 || cellIndex === 1 ? <code>{cell}</code> : cell}</td>)}</tr>)}</tbody></table></div></Section>}
      <Section title="3. Line by line">
        <ol className="explain-list">
          {lesson.lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ol>
      </Section>
      <Section title="Go deeper">
        <p>{deepExplanations[id]}</p>
      </Section>
      <Section title="Important terms and full forms">
        <div className="table-wrap">
          <table className="compare-table topic-terms">
            <thead>
              <tr>
                <th>Term</th>
                <th>Full form</th>
                <th>What it means</th>
              </tr>
            </thead>
            <tbody>
              {topicTerms[id].map((item) => (
                <tr key={item.term}>
                  <th scope="row">{item.term}</th>
                  <td>{item.fullForm ?? "—"}</td>
                  <td>{item.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="Which form should I use?">
        <p>{lesson.useWhen}</p>
      </Section>
      <CommonMistakes items={lesson.mistakes} />
    </TopicLayout>
  );
}









