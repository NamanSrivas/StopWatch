import React, { useEffect, useState } from 'react';
import CountdownTimer from './components/CountdownTimer';
import Stopwatch from './components/Stopwatch';
import TechUI from './components/TechUI';
import './styles/App.css';

function App() {
  const [tab, setTab] = useState('stopwatch'); // default visible
  const [boot, setBoot] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setBoot(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="app">
      {!boot && (
        <div className="boot-screen">
          <div className="quantum-core">
            <div className="core-center"></div>
            <div className="core-ring"></div>
            <div className="core-ring-outer"></div>
          </div>
          <div className="boot-text">
            <h2>Timer System</h2>
            <p>Loading interface...</p>
            <div className="loading-bar"><div className="loading-progress"></div></div>
          </div>
        </div>
      )}

      {boot && (
        <div className="container">
          <TechUI />
          <header className="header">
            <div className="system-title">
              <h1>Timer System</h1>
              <div className="subtitle">Advanced Timer Application</div>
            </div>
            <div className="tab-buttons">
              <button className={`tab-btn ${tab === 'countdown' ? 'active' : ''}`} onClick={() => setTab('countdown')}>⏱ Countdown</button>
              <button className={`tab-btn ${tab === 'stopwatch' ? 'active' : ''}`} onClick={() => setTab('stopwatch')}>⏲ Stopwatch</button>
            </div>
          </header>

          <main className="main-content">
            <div className="content-wrapper">
              {tab === 'countdown' ? <CountdownTimer /> : <Stopwatch />}
            </div>
          </main>

          <footer className="status-bar">
            <div className="status-item"><span className="status-dot active"></span>Systems Online</div>
            <div className="status-item"><span className="status-dot"></span>Tech Corp</div>
          </footer>
        </div>
      )}
    </div>
  );
}

export default App;
