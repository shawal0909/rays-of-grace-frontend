// frontend/src/pages/Dashboard.jsx

import React, { useState, useEffect } from 'react';
import { getPlayers, getClubs, getGames } from '../services/api';

function Dashboard() {
  const [stats, setStats] = useState({
    totalPlayers: 0,
    totalClubs: 0,
    totalGames: 0,
    topScorers: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [playersRes, clubsRes, gamesRes] = await Promise.all([
          getPlayers(),
          getClubs(),
          getGames()
        ]);

        const players = playersRes.data;
        const topScorers = players
          .map(p => ({
            name: `${p.first_name} ${p.last_name}`,
            goals: p.game_stats?.reduce((sum, s) => sum + s.goals, 0) || 0
          }))
          .sort((a, b) => b.goals - a.goals)
          .slice(0, 5);

        setStats({
          totalPlayers: players.length,
          totalClubs: clubsRes.data.length,
          totalGames: gamesRes.data.length,
          topScorers
        });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>📊 Dashboard</h2>

      <div className="dashboard-grid">
        <div className="stat-card">
          <h3>Total Players</h3>
          <div className="number">{stats.totalPlayers}</div>
        </div>
        <div className="stat-card">
          <h3>Total Clubs</h3>
          <div className="number">{stats.totalClubs}</div>
        </div>
        <div className="stat-card">
          <h3>Total Games</h3>
          <div className="number">{stats.totalGames}</div>
        </div>
      </div>

      <div className="table-container">
        <h3 style={{ marginBottom: '15px' }}>🏆 Top Scorers</h3>
        {stats.topScorers.length === 0 ? (
          <p>No goals recorded yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Player Name</th>
                <th>Goals</th>
              </tr>
            </thead>
            <tbody>
              {stats.topScorers.map((scorer, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{scorer.name}</td>
                  <td><span className="badge">{scorer.goals}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;