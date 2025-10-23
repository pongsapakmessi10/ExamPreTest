import { Link } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import { computeScore, getRankingLevel, saveScoreToRanking, getRanking } from "../utils/scoring";
import { useState, useEffect } from "react";

export default function Result() {
  const { shuffledQuestions, answers, reset, startedAt, startQuiz } = useQuiz();
  const { score, max, percentage } = computeScore(shuffledQuestions, answers);
  const durationSec = Math.round((Date.now() - startedAt) / 1000);
  const [ranking, setRanking] = useState([]);
  const [showRanking, setShowRanking] = useState(false);
  const [currentRank, setCurrentRank] = useState(null);

  useEffect(() => {
    const rankingData = getRanking();
    setRanking(rankingData);
    
    // Save current score
    const newEntry = saveScoreToRanking(score, max, percentage, durationSec);
    const updatedRanking = getRanking();
    setRanking(updatedRanking);
    
    // Find current rank
    const rank = updatedRanking.findIndex(entry => entry.id === newEntry.id);
    setCurrentRank(rank + 1);
  }, [score, max, percentage, durationSec]);

  const level = getRankingLevel(percentage);
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins} นาที ${secs} วินาที` : `${secs} วินาที`;
  };

  return (
    <section>
      <h1>ผลคะแนน</h1>
      <div className="score-card">
        <div className="score">{score} / {max}</div>
        <div className="percent" style={{ color: level.color }}>
          {percentage}%
        </div>
        <div className="time">เวลา: {formatTime(durationSec)}</div>
      </div>

      <div className="level-badge" style={{ backgroundColor: level.color }}>
        {level.level}
      </div>

      <div className="ranking-section">
        <button 
          className="btn ghost" 
          onClick={() => setShowRanking(!showRanking)}
        >
          🏆 อันดับคะแนนสูงสุด
        </button>
        
        {showRanking && (
          <div className="ranking-panel">
            <h3>อันดับคะแนนสูงสุด</h3>
            <div className="ranking-list">
              {ranking.slice(0, 10).map((entry, idx) => (
                <div 
                  key={entry.id} 
                  className={`ranking-item ${idx < 3 ? 'top-three' : ''}`}
                >
                  <div className="rank">#{idx + 1}</div>
                  <div className="score-info">
                    <div className="percentage">{entry.percentage}%</div>
                    <div className="time">{formatTime(entry.timeSpent)}</div>
                  </div>
                  <div className="date">
                    {new Date(entry.date).toLocaleDateString('th-TH')}
                  </div>
                </div>
              ))}
            </div>
            {currentRank && (
              <div className="current-rank">
                อันดับของคุณ: #{currentRank}
              </div>
            )}
          </div>
        )}
      </div>

      <details className="review">
        <summary>ดูเฉลย/คำตอบที่เลือก</summary>
        <ol>
          {shuffledQuestions.map((q, idx) => {
            const isCorrect = answers[q.id] === q.answerIndex;
            return (
              <li key={q.id} className={`review-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                <div className="stem">{idx + 1}. {q.stem}</div>
                <div className="answer-info">
                  <div className="correct-answer">
                    ✅ คำตอบที่ถูก: {q.choices[q.answerIndex]}
                  </div>
                  <div className="your-answer">
                    {answers[q.id] !== undefined ? (
                      <>
                        {isCorrect ? '✅' : '❌'} คุณเลือก: {q.choices[answers[q.id]]}
                      </>
                    ) : (
                      '❌ ไม่ได้ตอบ'
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </details>

      <div className="row">
        <Link className="btn ghost" to="/quiz">ย้อนกลับไปแก้</Link>
        <div className="spacer" />
        <Link className="btn" to="/" onClick={reset}>ทำใหม่</Link>
      </div>
    </section>
  );
}
