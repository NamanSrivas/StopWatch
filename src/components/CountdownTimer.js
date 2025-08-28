import React, { useEffect, useState } from 'react';
import { useTimer } from '../hooks/useTimer';
import MotivationalQuote from './MotivationalQuote';
import AlarmSound from './AlarmSound';
import '../styles/Timer.css';

const CountdownTimer = () => {
  const [h, setH] = useState('');
  const [m, setM] = useState('');
  const [s, setS] = useState('');
  const [isArmed, setIsArmed] = useState(false);
  const [showAlarm, setShowAlarm] = useState(false);
  const [playAlarm, setPlayAlarm] = useState(false);
  const [showQuote, setShowQuote] = useState(false);

  const total = () => (parseInt(h) || 0) * 3600 + (parseInt(m) || 0) * 60 + (parseInt(s) || 0);

  const { time, isRunning, isFinished, start, stop, reset, setInitialTime } = useTimer(0, true);

  useEffect(() => {
    if (isFinished) {
      setIsArmed(false);
      setShowAlarm(true);
      setPlayAlarm(true);
      setShowQuote(true);
    }
  }, [isFinished]);

  const format = (t) => {
    const hh = Math.floor(t / 3600);
    const mm = Math.floor((t % 3600) / 60);
    const ss = t % 60;
    return `${hh.toString().padStart(2,'0')}:${mm.toString().padStart(2,'0')}:${ss.toString().padStart(2,'0')}`;
  };

  const setTimer = () => {
    const T = total();
    if (T > 0) {
      setInitialTime(T);
      setIsArmed(true);
      setShowAlarm(false);
      setPlayAlarm(false);
      setShowQuote(false);
    }
  };

  const onReset = () => {
    reset();
    setIsArmed(false);
    setShowAlarm(false);
    setPlayAlarm(false);
    setShowQuote(false);
  };

  const progress = () => {
    if (!isArmed) return 0;
    const T = total();
    return T > 0 ? ((T - time) / T) * 100 : 0;
  };

  const stopAlarm = () => {
    setPlayAlarm(false);
    setShowAlarm(false);
  };

  return (
    <div className="timer-container">
      <div className="timer-card countdown-card">
        <div className="card-header">
          <h2>Countdown Timer</h2>
          <div className={`status-indicator ${isArmed ? 'armed' : 'disarmed'}`}>
            {isArmed ? 'Active' : 'Standby'}
          </div>
        </div>

        <div className="time-display-wrapper">
          <div className="circular-progress">
            <svg className="progress-ring" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(0,255,255,0.1)" strokeWidth="8" />
              <circle
                cx="100" cy="100" r="90" fill="none" stroke="url(#grad)" strokeWidth="8" strokeLinecap="round"
                style={{
                  strokeDasharray: `${2 * Math.PI * 90}`,
                  strokeDashoffset: `${2 * Math.PI * 90 * (1 - progress() / 100)}`,
                  transition: 'stroke-dashoffset 1s ease'
                }}
              />
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00FFFF" />
                  <stop offset="50%" stopColor="#0099FF" />
                  <stop offset="100%" stopColor="#8A2BE2" />
                </linearGradient>
              </defs>
            </svg>
            <div className="time-display">{format(time)}</div>
          </div>
        </div>

        {!isRunning && time === 0 && !showAlarm && (
          <div className="time-input">
            <div className="input-section">
              <div className="input-group">
                <label>Hours</label>
                <input className="tech-input" type="number" min="0" max="23" value={h} onChange={e => setH(e.target.value)} placeholder="00" />
              </div>
              <div className="input-separator">:</div>
              <div className="input-group">
                <label>Minutes</label>
                <input className="tech-input" type="number" min="0" max="59" value={m} onChange={e => setM(e.target.value)} placeholder="00" />
              </div>
              <div className="input-separator">:</div>
              <div className="input-group">
                <label>Seconds</label>
                <input className="tech-input" type="number" min="0" max="59" value={s} onChange={e => setS(e.target.value)} placeholder="00" />
              </div>
            </div>
          </div>
        )}

        {!showAlarm && (
          <div className="controls">
            {time === 0 && !isRunning ? (
              <button className="btn btn-primary tech-btn" onClick={setTimer} disabled={total() <= 0}>
                <span className="btn-text">Set Timer</span>
              </button>
            ) : (
              <>
                <button className={`btn tech-btn ${isRunning ? 'btn-danger' : 'btn-success'}`} onClick={isRunning ? stop : start} disabled={time === 0}>
                  <span className="btn-text">{isRunning ? 'Pause' : 'Start'}</span>
                </button>
                <button className="btn btn-secondary tech-btn" onClick={onReset}>
                  <span className="btn-text">Reset</span>
                </button>
              </>
            )}
          </div>
        )}

        {showAlarm && (
          <div className="alarm-container">
            <div className="time-up-message">
              <div className="alert-icon">⚠</div>
              <h3>Time Complete!</h3>
              <p>Your countdown has finished</p>
            </div>

            {/* Sound */}
            <AlarmSound playing={playAlarm} />

            {/* Big Stop Button */}
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
              <button className="btn btn-danger tech-btn" onClick={stopAlarm} style={{ minWidth: 180 }}>
                <span className="btn-text">🔕 Stop Alarm</span>
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 10 }}>
              <button className="btn btn-secondary tech-btn" onClick={onReset}>
                <span className="btn-text">Start New Timer</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {showQuote && !showAlarm && <MotivationalQuote />}
    </div>
  );
};

export default CountdownTimer;
