import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>Amdox Optimizer</h2>
        <div>
          <Link to="/" className="nav-link">Dashboard</Link>
          <Link to="/timeline" className="nav-link">Timeline</Link>
          <Link to="/team" className="nav-link">Team Analytics</Link>
          <Link to="/alerts" className="nav-link">HR Alerts</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
