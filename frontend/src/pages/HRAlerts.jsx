import React, { useEffect, useState } from 'react';
import api from '../api';

const HRAlerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await api.get('/alerts');
        setAlerts(res.data.alerts || []);
      } catch (err) {
        console.error("Alerts fetch error", err);
      }
    };
    fetchAlerts();
  }, []);

  return (
    <div className="container">
      <h2>⚠️ HR Burnout Alerts</h2>
      <div className="card">
        {alerts.length === 0 ? (
          <p>No active alerts. Team is healthy!</p>
        ) : (
          alerts.map(alert => (
            <div key={alert.id} className="alert-item">
              <strong>User Hash:</strong> {alert.user_hash.substring(0, 10)}...<br/>
              <strong>Reason:</strong> {alert.alert_reason}<br/>
              <small>{new Date(alert.timestamp).toLocaleString()}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HRAlerts;
