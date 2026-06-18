import { useState, useEffect } from 'react';
import './CyberLoader.css';

export function CyberLoader({ text = "SCANNING TARGET..." }) {
  const [dots, setDots] = useState('');
  const [logText, setLogText] = useState('Initializing scan engine');

  useEffect(() => {
    const dotInterval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);

    const logs = [
      'Bypassing firewall',
      'Injecting test payloads',
      'Analyzing HTTP responses',
      'Checking for XSS vulnerabilities',
      'Testing SQL injection vectors',
      'Scanning for exposed credentials',
      'Compiling security report'
    ];

    let logIndex = 0;
    const logInterval = setInterval(() => {
      logIndex = (logIndex + 1) % logs.length;
      setLogText(logs[logIndex]);
    }, 2500);

    return () => {
      clearInterval(dotInterval);
      clearInterval(logInterval);
    };
  }, []);

  return (
    <div className="cyber-loader-container">
      <div className="radar">
        <div className="radar-grid"></div>
        <div className="radar-sweep"></div>
        <div className="target target-1"></div>
        <div className="target target-2"></div>
        <div className="target target-3"></div>
      </div>

      <div className="terminal-box">
        <div className="terminal-header">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
          <span className="terminal-title">Buggy_Scanner.exe</span>
        </div>
        <div className="terminal-body">
          <p className="main-text">{text}{dots}</p>
          <p className="sub-text">{logText}...</p>
        </div>
      </div>
    </div>
  );
}
