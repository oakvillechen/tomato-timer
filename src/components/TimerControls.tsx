import React from 'react';

interface TimerControlsProps {
  onSetTime: (time: number) => void;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  isRunning: boolean;
}

const TimerControls: React.FC<TimerControlsProps> = ({ onSetTime, onStart, onPause, onReset, isRunning }) => {
  const presets = [5, 10, 15, 30, 45, 60];
  const [customTime, setCustomTime] = React.useState('');

  const handleCustomTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomTime(e.target.value);
  };

  const handleCustomTimeSet = () => {
    const time = parseInt(customTime, 10);
    if (!isNaN(time) && time > 0) {
      onSetTime(time * 60);
    }
  };

  return (
    <div className="text-center">
      <div className="my-3">
        {presets.map(preset => (
          <button key={preset} className="btn btn-secondary mx-1" onClick={() => onSetTime(preset * 60)}>
            {preset} min
          </button>
        ))}
      </div>
      <div className="my-3">
        <input type="number" value={customTime} onChange={handleCustomTimeChange} className="form-control d-inline-block w-auto" placeholder="Custom (mins)" />
        <button className="btn btn-primary mx-1" onClick={handleCustomTimeSet}>Set</button>
      </div>
      <div className="my-3">
        {!isRunning ? (
          <button className="btn btn-success mx-1" onClick={onStart}>Start</button>
        ) : (
          <button className="btn btn-warning mx-1" onClick={onPause}>Pause</button>
        )}
        <button className="btn btn-danger mx-1" onClick={onReset}>Reset</button>
      </div>
    </div>
  );
};

export default TimerControls;
