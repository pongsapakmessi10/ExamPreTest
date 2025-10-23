import { Routes, Route, Navigate, Link } from "react-router-dom";
import Intro from "./routes/Intro.jsx";
import Quiz from "./routes/Quiz.jsx";
import Result from "./routes/Result.jsx";
import { useQuiz } from "./context/QuizContext";

export default function App() {
  const { theme, toggleTheme } = useQuiz();

  return (
    <div className={`container ${theme}`}>
      <header className="nav">
        <Link to="/" className="brand">PreTest คณิต ม.3</Link>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<Intro />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/result" element={<Result />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <footer className="footer">© {new Date().getFullYear()} PreTest</footer>
    </div>
  );
}
