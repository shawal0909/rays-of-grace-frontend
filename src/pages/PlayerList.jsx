// frontend/src/pages/PlayerList.jsx

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPlayers, deletePlayer } from '../services/api';

function PlayerList() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      const response = await getPlayers({ search });
      setPlayers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching players:', error);
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPlayers();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      try {
        await deletePlayer(id);
        fetchPlayers();
      } catch (error) {
        console.error('Error deleting player:', error);
        alert('Failed to delete player. They may have related records.');
      }
    }
  };

  if (loading) return <div className="loading">Loading players...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>👥 All Players</h2>

      <div className="search-bar">
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', flex: '1' }}>
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">Search</button>
          <button type="button" className="btn btn-success" onClick={fetchPlayers}>Reset</button>
        </form>
        <Link to="/add-player" className="btn btn-success">+ Register New</Link>
      </div>

      <div className="table-container">
        {players.length === 0 ? (
          <p>No players found. Register your first player!</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Date of Birth</th>
                <th>Nationality</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player) => (
                <tr key={player.id}>
                  <td><strong>{player.first_name} {player.last_name}</strong></td>
                  <td>{player.date_of_birth}</td>
                  <td>{player.nationality || 'N/A'}</td>
                  <td>
                    {player.active ? (
                      <span className="badge badge-success">Active</span>
                    ) : (
                      <span className="badge badge-warning">Inactive</span>
                    )}
                  </td>
                  <td>
                    <Link to={`/players/${player.id}`} className="btn btn-primary" style={{ marginRight: '8px' }}>
                      View
                    </Link>
                    <button onClick={() => handleDelete(player.id)} className="btn btn-danger">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default PlayerList;