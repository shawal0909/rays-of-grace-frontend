// frontend/src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import PlayerList from './pages/PlayerList';
import PlayerProfile from './pages/PlayerProfile';
import AddPlayer from './pages/AddPlayer';
import './index.css';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <h1>⚽ <span>Rays of Grace</span> Academy</h1>
        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/players">Players</Link>
          <Link to="/add-player">Register Player</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/players" element={<PlayerList />} />
          <Route path="/players/:id" element={<PlayerProfile />} />
          <Route path="/add-player" element={<AddPlayer />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;