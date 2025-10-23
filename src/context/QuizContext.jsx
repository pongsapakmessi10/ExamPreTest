import { createContext, useContext, useMemo, useState, useEffect } from "react";
import { QUESTIONS } from "../data/questions";

const QuizContext = createContext(null);

export function QuizProvider({ children }) {
  const [answers, setAnswers] = useState(() => {
    const saved = localStorage.getItem("answers");
    return saved ? JSON.parse(saved) : {};
  });
  const [startedAt, setStartedAt] = useState(() => Date.now());
  const [timeLimit, setTimeLimit] = useState(() => {
    const saved = localStorage.getItem("timeLimit");
    return saved ? parseInt(saved) : 0; // 0 = no time limit
  });
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved || "dark";
  });

  useEffect(() => {
    localStorage.setItem("answers", JSON.stringify(answers));
  }, [answers]);

  useEffect(() => {
    localStorage.setItem("timeLimit", timeLimit.toString());
  }, [timeLimit]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const totalQuestions = QUESTIONS.length;

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const shuffleQuestionOptions = (question) => {
    const shuffledChoices = [...question.choices];
    const correctIndex = question.answerIndex;
    
    // Shuffle the choices
    for (let i = shuffledChoices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledChoices[i], shuffledChoices[j]] = [shuffledChoices[j], shuffledChoices[i]];
    }
    
    // Find new index of correct answer
    const newAnswerIndex = shuffledChoices.findIndex(choice => choice === question.choices[correctIndex]);
    
    return {
      ...question,
      choices: shuffledChoices,
      answerIndex: newAnswerIndex
    };
  };

  const value = useMemo(() => ({
    QUESTIONS,
    shuffledQuestions,
    totalQuestions,
    answers,
    setAnswer: (qid, choiceIndex) =>
      setAnswers(prev => ({ ...prev, [qid]: choiceIndex })),
    reset: () => {
      setAnswers({});
      setStartedAt(Date.now());
      localStorage.removeItem("answers");
      setShuffledQuestions([]);
    },
    startQuiz: () => {
      const shuffled = shuffleArray(QUESTIONS).map(shuffleQuestionOptions);
      setShuffledQuestions(shuffled);
      setStartedAt(Date.now());
      setAnswers({});
    },
    startedAt,
    timeLimit,
    setTimeLimit,
    theme,
    toggleTheme: () => setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }), [answers, totalQuestions, startedAt, timeLimit, theme, shuffledQuestions]);

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>;
}

export const useQuiz = () => useContext(QuizContext);
