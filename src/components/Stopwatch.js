import React, { useState } from 'react';
import { useTimer } from '../hooks/useTimer';
import '../styles/Timer.css';

const Stopwatch = () => {
  const { time, isRunning, start, stop, reset } = useTimer(0, false);
  const [laps, setLaps] = useState([]);

  const format = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
    // Milliseconds display is optional, we do 1s resolution to keep simple
  };

  const onLap = () => {
    if (!isRunning) return;
    setLaps(prev => [{ id: prev.length + 1, value: time, label: format(time) }, ...prev]);
  };

  const onReset = () => {
    reset();
    setLaps([]);
  };

  return (
    <div className="timer-container">
      <div className="timer-card stopwatch-card">
        <div className="card-header">
          <h2>Stopwatch</h2>
          <div className={`status-indicator ${isRunning ? 'active' : 'standby'}`}>
            {isRunning ? 'Running' : 'Stopped'}
          </div>
        </div>

        <div className="time-display-wrapper">
          <div className="quantum-display">
            <div className="quantum-center">
              <div className="time-display stopwatch-display">{format(time)}</div>
            </div>
            <div className="quantum-ring"></div>
            <div className="quantum-ring-outer"></div>
          </div>
        </div>

        <div className="controls">
          <button className={`btn tech-btn ${isRunning ? 'btn-danger' : 'btn-success'}`} onClick={isRunning ? stop : start}>
            <span className="btn-text">{isRunning ? 'Stop' : 'Start'}</span>
          </button>
          <button className="btn btn-warning tech-btn" onClick={onLap} disabled={!isRunning}>
            <span className="btn-text">Lap</span>
          </button>
          <button className="btn btn-secondary tech-btn" onClick={onReset}>
            <span className="btn-text">Reset</span>
          </button>
        </div>

        {laps.length > 0 && (
          <div className="lap-times">
            <h3>Lap Records</h3>
            <div className="lap-list">
              {laps.map(l => (
                <div key={l.id} className="lap-item">
                  <span className="lap-number">Lap {l.id}</span>
                  <span className="lap-time">{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stopwatch;
