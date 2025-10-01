import { useState, useEffect } from 'react';
import './CountdownTimer.css';

const CountdownTimer = () => {
  const [time, setTime] = useState(10);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let timerId = null;

    if (isActive && time > 0) {
      timerId = setTimeout(() => {
        setTime(prevTime => prevTime - 1);
      }, 1000);
    } else if (time === 0 && isActive) {
      setIsFinished(true);
      setIsActive(false);
    }

    return () => {
      if (timerId) {
        clearTimeout(timerId);
      }
    };
  }, [time, isActive]);

  const startTimer = () => {
    if (time === 0) {
      setTime(10);
      setIsFinished(false);
    }
    setIsActive(true);
  };

  const stopTimer = () => {
    setIsActive(false);
  };

  const resetTimer = () => {
    setIsActive(false);
    setTime(10);
    setIsFinished(false);
  };

  const setTimerMode = (seconds) => {
    setIsActive(false);
    setTime(seconds);
    setIsFinished(false);
  };

  return (
    <div className="countdown-timer">
      <h1>Таймер обратного отсчёта</h1>
      
      <div className="timer-display">
        {isFinished ? (
          <div className="time-finished">Время вышло! ⏰</div>
        ) : (
          <div className="time-left">
            Осталось: <span className="time-number">{time}</span> секунд
          </div>
        )}
      </div>

      <div className="timer-controls">
        <button 
          onClick={startTimer} 
          disabled={isActive}
          className="btn btn-start"
        >
          Старт
        </button>
        <button 
          onClick={stopTimer} 
          disabled={!isActive}
          className="btn btn-stop"
        >
          Стоп
        </button>
        <button 
          onClick={resetTimer}
          className="btn btn-reset"
        >
          Сброс
        </button>
      </div>

      <div className="timer-modes">
        <h3>Режимы таймера:</h3>
        <div className="mode-buttons">
          <button onClick={() => setTimerMode(10)} className="btn-mode">10 сек</button>
          <button onClick={() => setTimerMode(30)} className="btn-mode">30 сек</button>
          <button onClick={() => setTimerMode(60)} className="btn-mode">1 минута</button>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;