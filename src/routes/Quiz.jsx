import { useMemo, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import QuestionCard from "../components/QuestionCard";
import ProgressBar from "../components/ProgressBar";
import Timer from "../components/Timer";

export default function Quiz() {
  const { shuffledQuestions, answers, setAnswer, timeLimit, startedAt } = useQuiz();
  const [index, setIndex] = useState(0);
  const [timeUp, setTimeUp] = useState(false);
  const nav = useNavigate();

  const q = useMemo(() => shuffledQuestions[index], [shuffledQuestions, index]);
  const completed = Object.keys(answers).length;
  const total = shuffledQuestions.length;
  const unanswered = shuffledQuestions.filter(q => answers[q.id] === undefined);

  useEffect(() => {
    if (timeUp) {
      nav("/result");
    }
  }, [timeUp, nav]);

  function next() {
    if (index < total - 1) setIndex(i => i + 1);
  }
  
  function prev() {
    if (index > 0) setIndex(i => i - 1);
  }
  
  function submit() {
    nav("/result");
  }

  function jumpToQuestion(questionIndex) {
    setIndex(questionIndex);
  }

  if (!q) {
    return <div>กำลังโหลด...</div>;
  }

  return (
    <section>
      <div className="quiz-header">
        <ProgressBar value={completed} max={total} />
        {timeLimit > 0 && (
          <Timer 
            timeLimit={timeLimit} 
            startedAt={startedAt} 
            onTimeUp={() => setTimeUp(true)}
          />
        )}
      </div>

      <div className="question-navigation">
        <div className="question-grid">
          {shuffledQuestions.map((question, idx) => (
            <button
              key={question.id}
              className={`question-btn ${
                idx === index ? 'current' : 
                answers[question.id] !== undefined ? 'answered' : 'unanswered'
              }`}
              onClick={() => jumpToQuestion(idx)}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <QuestionCard
        key={q.id}
        q={q}
        chosen={answers[q.id]}
        onChoose={(choiceIndex) => setAnswer(q.id, choiceIndex)}
        questionNumber={index + 1}
        totalQuestions={total}
      />

      <div className="row">
        <button className="btn ghost" disabled={index === 0} onClick={prev}>
          ก่อนหน้า
        </button>
        <div className="spacer" />
        {index < total - 1 ? (
          <button className="btn" onClick={next}>ถัดไป</button>
        ) : (
          <button className="btn primary" onClick={submit}>ส่งคำตอบ</button>
        )}
      </div>

      <div className="quiz-summary">
        <p className="muted">ตอบแล้ว {completed}/{total} ข้อ</p>
        {unanswered.length > 0 && (
          <details className="unanswered-summary">
            <summary>ข้อที่ยังไม่ได้ตอบ ({unanswered.length} ข้อ)</summary>
            <div className="unanswered-list">
              {unanswered.map(q => (
                <button
                  key={q.id}
                  className="unanswered-btn"
                  onClick={() => {
                    const questionIndex = shuffledQuestions.findIndex(sq => sq.id === q.id);
                    jumpToQuestion(questionIndex);
                  }}
                >
                  ข้อ {shuffledQuestions.findIndex(sq => sq.id === q.id) + 1}
                </button>
              ))}
            </div>
          </details>
        )}
      </div>
    </section>
  );
}
