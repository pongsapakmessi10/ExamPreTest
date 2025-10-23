export function computeScore(questions, answers) {
  let score = 0;
  for (const q of questions) {
    if (answers[q.id] === q.answerIndex) score += q.points ?? 1;
  }
  const max = questions.reduce((s, q) => s + (q.points ?? 1), 0);
  return { score, max, percentage: Math.round((score / max) * 100) };
}

export function getRankingLevel(percentage) {
  if (percentage >= 90) return { level: "ยอดเยี่ยม", color: "#10b981" };
  if (percentage >= 80) return { level: "ดีมาก", color: "#3b82f6" };
  if (percentage >= 70) return { level: "ดี", color: "#8b5cf6" };
  if (percentage >= 60) return { level: "พอใช้", color: "#f59e0b" };
  return { level: "ต้องปรับปรุง", color: "#ef4444" };
}

export function saveScoreToRanking(score, max, percentage, timeSpent) {
  const ranking = JSON.parse(localStorage.getItem('quizRanking') || '[]');
  const newEntry = {
    id: Date.now(),
    score,
    max,
    percentage,
    timeSpent,
    date: new Date().toISOString(),
    timestamp: Date.now()
  };
  
  ranking.push(newEntry);
  ranking.sort((a, b) => b.percentage - a.percentage || a.timeSpent - b.timeSpent);
  
  // Keep only top 50 scores
  const topRanking = ranking.slice(0, 50);
  localStorage.setItem('quizRanking', JSON.stringify(topRanking));
  
  return newEntry;
}

export function getRanking() {
  return JSON.parse(localStorage.getItem('quizRanking') || '[]');
}
