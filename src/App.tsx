import React, { useState, useEffect } from 'react';
import './App.css';
import DateDisplay from './components/DateDisplay';
import CircularTimer from './components/CircularTimer';
import TimerControls from './components/TimerControls';

function App() {
  const [time, setTime] = useState(25 * 60);
  const [duration, setDuration] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if ('Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission();
    }
  }, []);

  const playSound = (soundFile: string) => {
    const audio = new Audio(soundFile);
    audio.onerror = () => {
      console.warn(`Audio file not found: ${soundFile}. Please add it to the public folder.`);
    };
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.error(`Could not play audio ${soundFile}:`, error);
      });
    }
  };

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isRunning) {
      if (time > 0) {
        interval = setInterval(() => {
          setTime(prevTime => prevTime - 1);
        }, 1000);
      } else {
        // Time is 0
        if (Notification.permission === 'granted') {
          new Notification("Time's up!");
        }
        setIsRunning(false);
      }

      if (time === 10) {
        playSound('/countdown_10.mp3');
      }
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning, time]);

  const handleSetTime = (newTime: number) => {
    setTime(newTime);
    setDuration(newTime);
    setIsRunning(false);
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setTime(duration);
    setIsRunning(false);
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card text-center">
            <div className="card-header">
              <h1>Tomato Timer</h1>
            </div>
            <div className="card-body">
              <CircularTimer time={time} duration={duration} />
              <DateDisplay />
              <TimerControls
                onSetTime={handleSetTime}
                onStart={handleStart}
                onPause={handlePause}
                onReset={handleReset}
                isRunning={isRunning}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
