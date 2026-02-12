import React, { useState, useEffect } from 'react';
import api from '../api';

const Dashboard = () => {
  const [userId, setUserId] = useState('demo_user');
  const [text, setText] = useState('');
  const [status, setStatus] = useState('');
  const [data, setData] = useState(null);

  const handleObserve = async () => {
    setStatus('Analyzing...');
    try {
      const payload = {
        user_id: userId,
        text_content: text || undefined,
        // For demo simplicity, we aren't uploading real files yet, 
        // but the backend supports image_b64 and audio_b64
        timestamp: new Date().toISOString()
      };
      
      const res = await api.post('/observe', payload);
      setData(res.data);
      setStatus('Analysis Complete');
    } catch (err) {
      console.error(err);
      setStatus('Error calling API');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h3>👋 Welcome, {userId}</h3>
        <p>Enter your status update to analyze mood & stress.</p>
        
        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <input 
            type="text" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="How are you feeling today?" 
            style={{ flex: 1, padding: '10px' }}
          />
          <button className="btn" onClick={handleObserve}>Analyze</button>
        </div>
        <small>{status}</small>
      </div>

      {data && (
        <div className="grid">
          {/* Results */}
          <div className="card">
            <h4>🎭 Detected Emotion</h4>
            {data.sensing_results.text && (
              <div>
                <strong>Text:</strong> {data.sensing_results.text.emotion} 
                ({(data.sensing_results.text.confidence * 100).toFixed(1)}%)
              </div>
            )}
            {/* If we had image/audio results they would show here */}
          </div>

          <div className="card">
            <h4>❤️ Stress Level</h4>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: data.stress_analysis.stress_score > 50 ? '#e74c3c' : '#2ecc71' }}>
              {data.stress_analysis.stress_score?.toFixed(1) || 0}
            </div>
            <p>Level: {data.stress_analysis.level || 'Low'}</p>
          </div>

          <div className="card">
            <h4>✅ Recommended Tasks</h4>
            <ul>
              {data.recommendations.map((task, idx) => (
                <li key={idx} style={{ marginBottom: '5px' }}>
                  <strong>{task.type.toUpperCase()}:</strong> {task.description}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
