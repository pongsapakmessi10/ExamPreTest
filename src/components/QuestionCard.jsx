export default function QuestionCard({ q, chosen, onChoose, questionNumber, totalQuestions }) {
  return (
    <div className="card">
      <div className="question-header">
        <span className="question-number">ข้อ {questionNumber} / {totalQuestions}</span>
      </div>
      <div className="stem">{q.stem}</div>
      <ul className="choices">
        {q.choices.map((c, idx) => {
          const id = `q${q.id}_c${idx}`;
          return (
            <li key={idx}>
              <label htmlFor={id} className={chosen === idx ? "choice selected" : "choice"}>
                <input
                  id={id}
                  type="radio"
                  name={`q-${q.id}`}
                  checked={chosen === idx}
                  onChange={() => onChoose(idx)}
                />
                <span className="choice-text">{c}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
