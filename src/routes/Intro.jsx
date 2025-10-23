import { useNavigate } from "react-router-dom";
import { useQuiz } from "../context/QuizContext";
import { useState } from "react";

export default function Intro() {
  const nav = useNavigate();
  const { totalQuestions, reset, startQuiz, timeLimit, setTimeLimit } = useQuiz();
  const [showSettings, setShowSettings] = useState(false);

  function start() {
    reset();
    startQuiz();
    nav("/quiz");
  }

  const timeOptions = [
    { value: 0, label: "ไม่จำกัดเวลา" },
    { value: 300, label: "5 นาที" },
    { value: 600, label: "10 นาที" },
    { value: 900, label: "15 นาที" },
    { value: 1200, label: "20 นาที" }
  ];

  return (
    <section>
      <h1>แบบทดสอบก่อนเรียน (PreTest) คณิตศาสตร์ ม.3</h1>
      <ul className="info">
        <li>จำนวนข้อ: {totalQuestions} ข้อ</li>
        <li>รูปแบบ: ปรนัย 4 ตัวเลือก</li>
        <li>ระบบจะแสดงคะแนนทันทีเมื่อส่งคำตอบ</li>
        <li>คำถามและตัวเลือกจะถูกสลับลำดับทุกครั้ง</li>
      </ul>

      <div className="settings-section">
        <button 
          className="btn ghost" 
          onClick={() => setShowSettings(!showSettings)}
        >
          ⚙️ การตั้งค่า
        </button>
        
        {showSettings && (
          <div className="settings-panel">
            <label>
              จำกัดเวลา:
              <select 
                value={timeLimit} 
                onChange={(e) => setTimeLimit(parseInt(e.target.value))}
                className="time-select"
              >
                {timeOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
      </div>

      <button className="btn primary" onClick={start}>
        เริ่มทำแบบทดสอบ
      </button>
    </section>
  );
}
