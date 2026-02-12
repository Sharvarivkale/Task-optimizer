import React, { useEffect, useState } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import api from '../api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const MoodTimeline = () => {
  const [chartData, setChartData] = useState(null);
  const userId = 'demo_user'; // Hardcoded for demo

  useEffect(() => {
    // Poll or fetch once
    const fetchData = async () => {
      try {
        // We assume this endpoint returns list of { timestamp, score }
        const res = await api.get(`/stress/${userId}`);
        const history = res.data.history || [];
        
        const labels = history.map(h => new Date(h.timestamp).toLocaleTimeString());
        const dataPoints = history.map(h => h.score);

        setChartData({
          labels,
          datasets: [
            {
              label: 'Stress Score Over Time',
              data: dataPoints,
              borderColor: 'rgb(255, 99, 132)',
              backgroundColor: 'rgba(255, 99, 132, 0.5)',
            },
          ],
        });
      } catch (err) {
        console.error("Failed to load timeline", err);
      }
    };
    
    fetchData();
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h3>📈 Mood & Stress Timeline</h3>
        {chartData ? <Line data={chartData} /> : <p>Loading history...</p>}
      </div>
    </div>
  );
};

export default MoodTimeline;
