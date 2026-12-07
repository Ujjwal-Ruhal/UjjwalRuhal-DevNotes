// Shared lesson renderer for the HTML and CSS learning paths.
import { useState } from "react";
import fundamentalsContent from '../content/data/web-fundamentals.json';
const { lessons, topicTerms, codeWalkthroughs, deepExplanations, practiceSolutions } = fundamentalsContent;
import {
  TopicLayout,
  Section,
  RealLifeExample,
  CodeWithOutput,
  CommonMistakes,
} from "./TopicParts.jsx";



export default function WebFundamentalsLesson({ id }) {
  const lesson = lessons[id];
  if (!lesson) return null;
  return (
    <TopicLayout title={lesson.title} intro={lesson.intro}>
      <Section title="1. What is it?">
        <p>{lesson.what}</p>
        <RealLifeExample>{lesson.realLife}</RealLifeExample>
      </Section>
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
      <PracticeReview id={id} exercises={lesson.exercises} />
    </TopicLayout>
  );
}









function normalizeAnswer(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9#-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function PracticeReview({ id, exercises }) {
  const [responses, setResponses] = useState({});
  const [feedback, setFeedback] = useState({});
  const [hints, setHints] = useState({});
  const [answers, setAnswers] = useState({});
  const solutions = practiceSolutions[id] ?? [];
  function checkAnswer(index) {
    const response = normalizeAnswer(responses[index] ?? "");
    if (!response) {
      setFeedback((current) => ({
        ...current,
        [index]: {
          correct: false,
          message: "Pehle apna jawab likhein, phir check karein.",
        },
      }));
      return;
    }
    const required = solutions[index]?.keywords ?? [];
    const matched = required.filter((word) =>
      response.includes(normalizeAnswer(word)),
    );
    const correct =
      required.length > 0 &&
      matched.length >= Math.ceil(required.length * 0.66);
    setFeedback((current) => ({
      ...current,
      [index]: {
        correct,
        message: correct
          ? "Sahi! Aapke jawab mein zaroori concepts hain."
          : `Abhi poora sahi nahi. ${matched.length}/${required.length} key points mile—hint aur sample answer dekhein.`,
      },
    }));
  }
  return (
    <section className="lesson-section practice-review">
      <h2>Try it yourself</h2>
      <p>
        Apna jawab likhkar check karein. Checker sample answer ke key terms
        dekhta hai; wording alag ho sakti hai.
      </p>
      <ol className="practice-list">
        {exercises.map((exercise, index) => (
          <li className="practice-card" key={exercise.question}>
            <strong>{exercise.question}</strong>
            <label className="sr-only" htmlFor={`${id}-answer-${index}`}>
              Your answer
            </label>
            <textarea
              id={`${id}-answer-${index}`}
              value={responses[index] ?? ""}
              onChange={(event) => {
                setResponses((current) => ({
                  ...current,
                  [index]: event.target.value,
                }));
                setFeedback((current) => {
                  const next = { ...current };
                  delete next[index];
                  return next;
                });
              }}
              placeholder="Yahan apna answer likhein…"
            />
            <div className="practice-actions">
              <button
                className="practice-check"
                onClick={() => checkAnswer(index)}
              >
                Check answer
              </button>
              <button
                className="text-button"
                onClick={() =>
                  setHints((current) => ({
                    ...current,
                    [index]: !current[index],
                  }))
                }
              >
                {hints[index] ? "Hide hint" : "Show hint"}
              </button>
              <button
                className="text-button"
                onClick={() =>
                  setAnswers((current) => ({
                    ...current,
                    [index]: !current[index],
                  }))
                }
              >
                {answers[index] ? "Hide answer" : "Show answer"}
              </button>
            </div>
            {feedback[index] && (
              <p
                className={`practice-feedback ${feedback[index].correct ? "correct" : "incorrect"}`}
                role="status"
              >
                {feedback[index].message}
              </p>
            )}
            {hints[index] && (
              <p className="practice-hint">
                <strong>Hint:</strong> {exercise.hint}
              </p>
            )}
            {answers[index] && (
              <p className="practice-model">
                <strong>Sample answer:</strong>{" "}
                {solutions[index]?.answer ?? exercise.hint}
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
