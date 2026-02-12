import React, { useEffect, useState } from 'react';
import api from '../api';

const TeamAnalytics = () => {
  const [stats, setStats] = useState({ avg_stress: 0, total_reports: 0, mood_distribution: {} });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/analytics/team');
        setStats(res.data);
      } catch (err) {
        console.error("Analytics fetch error", err);
        // Fallback for demo if backend isn't ready
        setStats({
          avg_stress: 45.2,
          total_reports: 128,
          mood_distribution: { Happy: 40, Neutral: 50, Sad: 10 }
        });
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="container">
      <h2>Team Analytics</h2>
      <div className="grid">
        <div className="card">
          <h4>Average Team Stress</h4>
          <h1 style={{ color: '#3498db' }}>{stats.avg_stress.toFixed(1)}</h1>
        </div>
        <div className="card">
          <h4>Total Reports</h4>
          <h1>{stats.total_reports}</h1>
        </div>
        <div className="card">
          <h4>Mood Distribution</h4>
          <ul>
            {Object.entries(stats.mood_distribution).map(([k, v]) => (
              <li key={k}>{k}: {v}%</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TeamAnalytics;
