import React, { useState, useEffect } from 'react';

export default function VectorCafe() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [task, setTask] = useState("");

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((timeLeft) => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(25 * 60);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const mockUsers = [
    { name: "Aisha", task: "Learning Python data structures" },
    { name: "Maya", task: "Debugging a React component" },
    { name: "Priya", task: "Reading GitHub docs" },
    { name: "Sarah", task: "Working on CSS layouts" }
  ];

  return (
    <div style={{ backgroundColor: '#ffffff', color: '#000000', minHeight: '100vh', padding: '2rem', fontFamily: 'monospace' }}>
      
      {/* Header */}
      <header style={{ borderBottom: '2px solid black', paddingBottom: '1rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>☕ Vector Cafe</h1>
        <p style={{ margin: 0 }}>Low-Bandwidth Co-Working for Women in Tech</p>
      </header>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        
        {/* Left Column: User Controls */}
        <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Pomodoro Timer */}
          <div style={{ border: '2px solid black', padding: '1.5rem', textAlign: 'center' }}>
            <h2 style={{ margin: '0 0 1rem 0' }}>Focus Timer</h2>
            <div style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              {formatTime(timeLeft)}
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button 
                onClick={toggleTimer}
                style={{ backgroundColor: isActive ? '#000' : '#fff', color: isActive ? '#fff' : '#000', border: '2px solid black', padding: '0.5rem 1rem', cursor: 'pointer', fontFamily: 'monospace', fontWeight: 'bold' }}
              >
                {isActive ? 'PAUSE' : 'START'}
              </button>
              <button 
                onClick={resetTimer}
                style={{ backgroundColor: '#fff', color: '#000', border: '2px solid black', padding: '0.5rem 1rem', cursor: 'pointer', fontFamily: 'monospace', fontWeight: 'bold' }}
              >
                RESET
              </button>
            </div>
          </div>

          {/* Task Input */}
          <div style={{ border: '2px solid black', padding: '1.5rem' }}>
            <h3 style={{ margin: '0 0 1rem 0' }}>Take a Seat</h3>
            <label style={{ display: 'block', marginBottom: '0.5rem' }}>What are you coding today?</label>
            <input 
              type="text" 
              placeholder="e.g., Building my first API..."
              value={task}
              onChange={(e) => setTask(e.target.value)}
              style={{ width: '100%', border: '2px solid black', padding: '0.5rem', boxSizing: 'border-box', fontFamily: 'monospace' }}
            />
          </div>
        </div>

        {/* Right Column: Cafe Floor (Other Users) */}
        <div style={{ flex: '2 1 400px' }}>
          <h2 style={{ borderBottom: '2px solid black', paddingBottom: '0.5rem', margin: '0 0 1.5rem 0' }}>Cafe Floor</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
            
            {/* The User's active task */}
            {task && (
              <div style={{ border: '2px solid black', padding: '1rem', borderStyle: 'dashed' }}>
                <strong style={{ display: 'block', marginBottom: '0.5rem' }}>👤 You</strong>
                <span>{task}</span>
              </div>
            )}

            {/* Mock Users */}
            {mockUsers.map((user, index) => (
              <div key={index} style={{ border: '2px solid black', padding: '1rem' }}>
                <strong style={{ display: 'block', marginBottom: '0.5rem' }}>👤 {user.name}</strong>
                <span>{user.task}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
