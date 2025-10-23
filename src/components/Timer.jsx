import { useState, useEffect } from "react";

export default function Timer({ timeLimit, startedAt, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(timeLimit);

  useEffect(() => {
    if (timeLimit === 0) return;

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const remaining = timeLimit - elapsed;
      
      if (remaining <= 0) {
        setTimeLeft(0);
        onTimeUp();
        clearInterval(interval);
      } else {
        setTimeLeft(remaining);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLimit, startedAt, onTimeUp]);

  if (timeLimit === 0) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isWarning = timeLeft <= 60;
  const isCritical = timeLeft <= 30;

  return (
    <div className={`timer ${isCritical ? 'critical' : isWarning ? 'warning' : ''}`}>
      <div className="timer-icon">⏰</div>
      <div className="timer-text">
        {minutes}:{seconds.toString().padStart(2, '0')}
      </div>
    </div>
  );
}
