import { useEffect, useRef, useState } from 'react';
import { getGrade } from '../analyser';
import './ScoreRing.css';

export default function ScoreRing({ score }) {
  const [displayed, setDisplayed] = useState(0);
  const { grade, label, color } = getGrade(score);

  // Animate count-up
  useEffect(() => {
    let current = 0;
    const step = score / 60;
    const timer = setInterval(() => {
      current += step;
      if (current >= score) { setDisplayed(score); clearInterval(timer); }
      else setDisplayed(Math.floor(current));
    }, 16);
    return () => clearInterval(timer);
  }, [score]);

  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const dash = (score / 100) * circumference;

  return (
    <div className="score-ring-wrap fade-in">
      <div className="score-ring-container">
        <svg viewBox="0 0 200 200" className="score-svg">
          {/* Background track */}
          <circle cx="100" cy="100" r={radius} className="ring-track" />
          {/* Animated progress */}
          <circle
            cx="100" cy="100" r={radius}
            className="ring-progress"
            style={{
              strokeDasharray: `${circumference}`,
              strokeDashoffset: `${circumference - dash}`,
              stroke: color,
            }}
          />
          {/* Glow circle */}
          <circle
            cx="100" cy="100" r={radius}
            className="ring-glow"
            style={{
              strokeDasharray: `${circumference}`,
              strokeDashoffset: `${circumference - dash}`,
              stroke: color,
            }}
          />
        </svg>

        <div className="ring-center">
          <div className="ring-score" style={{ color }}>{displayed}</div>
          <div className="ring-max">/100</div>
          <div className="ring-grade" style={{ color }}>{grade}</div>
        </div>
      </div>
      <div className="score-label">{label} ATS Score</div>
    </div>
  );
}
