import React from 'react';
import './CircularTimer.css';

interface CircularTimerProps {
  time: number;
  duration: number;
}

const CircularTimer: React.FC<CircularTimerProps> = ({ time, duration }) => {
  const radius = 120;
  const strokeWidth = 20;
  const circumference = 2 * Math.PI * radius;
  const progress = duration > 0 ? (time / duration) : 0;
  const offset = circumference - progress * circumference;

  const formatTime = (timeInSeconds: number) => {
    const minutes = Math.floor(timeInSeconds / 60).toString().padStart(2, '0');
    const seconds = (timeInSeconds % 60).toString().padStart(2, '0');
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="circular-timer">
      <svg className="progress-ring" width="280" height="280">
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff0000" />
            <stop offset="25%" stopColor="#ff7f00" />
            <stop offset="50%" stopColor="#ffff00" />
            <stop offset="75%" stopColor="#00ff00" />
            <stop offset="100%" stopColor="#0000ff" />
          </linearGradient>
        </defs>
        <circle
          className="progress-ring__circle"
          stroke="url(#gradient)"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx="140"
          cy="140"
          style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
        />
      </svg>
      <div className="time-display">
        {formatTime(time)}
      </div>
    </div>
  );
};

export default CircularTimer;
