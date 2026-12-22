import { useState } from "react";

import {
  ArrowRight,
  FileText,
  Check,
  RotateCcw
} from "lucide-react";

const questions = [
  "How would you generate interview questions from a candidate's resume?",

  "How would you save previous interview sessions in a database?",

  "What would you do if the AI generated an irrelevant question?",

  "How would you measure a candidate's progress over multiple sessions?"
];

export default function InterviewPreview() {
  const [index, setIndex] = useState(0);

  const last = index === questions.length - 1;

  return (
    <div className="interview-preview">

      <div className="preview-top">

        <strong>Interview IQ</strong>

        <span className="preview-badge">
          Sample demo
        </span>

      </div>

      <div className="resume-preview">

        <FileText size={21} strokeWidth={1.6} />

        <div>
          <strong>Abhishek_Resume.pdf</strong>
          <small>Example candidate profile</small>
        </div>

        <Check size={17} />

      </div>

      <div className="question-box">

        <span>
          QUESTION 0{index + 1} / 04
        </span>

        <p aria-live="polite">
          {questions[index]}
        </p>

      </div>

      <div className="preview-controls">

        <div className="question-progress">
          {questions.map((question, i) => (
            <i
              key={question}
              className={i <= index ? "filled" : ""}
            />
          ))}
        </div>

        <button
          className="preview-button"
          onClick={() =>
            setIndex((index + 1) % questions.length)
          }
        >
          {last ? "Restart" : "Next question"}

          {last
            ? <RotateCcw size={15} />
            : <ArrowRight size={15} />
          }
        </button>

      </div>

    </div>
  );
}
