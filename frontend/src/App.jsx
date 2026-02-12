import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import MoodTimeline from './pages/MoodTimeline';
import TeamAnalytics from './pages/TeamAnalytics';
import HRAlerts from './pages/HRAlerts';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="container privacy-banner">
          🔒 <strong>Privacy First:</strong> User IDs are anonymized using SHA-256. No raw biometric data is stored.
        </div>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/timeline" element={<MoodTimeline />} />
          <Route path="/team" element={<TeamAnalytics />} />
          <Route path="/alerts" element={<HRAlerts />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
