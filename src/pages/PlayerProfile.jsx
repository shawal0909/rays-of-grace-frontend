// frontend/src/pages/PlayerProfile.jsx

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPlayerFullProfile, getPlayerStatsSummary } from '../services/api';

function PlayerProfile() {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, summaryRes] = await Promise.all([
          getPlayerFullProfile(id),
          getPlayerStatsSummary(id)
        ]);
        setPlayer(profileRes.data);
        setSummary(summaryRes.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching player profile:', error);
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="loading">Loading player profile...</div>;
  if (!player) return <div className="error">Player not found</div>;

  const initials = `${player.first_name?.[0] || ''}${player.last_name?.[0] || ''}`;

  return (
    <div>
      <Link to="/players" className="btn btn-primary" style={{ marginBottom: '20px' }}>
        ← Back to Players
      </Link>

      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-info">
            <h2>
              {player.first_name} {player.last_name}
              <a 
                href={`http://127.0.0.1:8000/api/players/${player.id}/pdf/`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn btn-primary" 
                style={{ marginLeft: '15px', fontSize: '14px', padding: '6px 14px' }}
              >
                📄 Download PDF
              </a>
            </h2>
            <p>📍 {player.nationality || 'Nationality not set'} • 🎂 {player.date_of_birth}</p>
            <p>📞 {player.contact_phone || 'No phone'} • ✉️ {player.contact_email || 'No email'}</p>
            <p>
              Status: {player.active ? (
                <span className="badge badge-success">Active</span>
              ) : (
                <span className="badge badge-warning">Inactive</span>
              )}
            </p>
          </div>
        </div>

        <div className="info-grid">
          <div className="info-item">
            <label>Medical Conditions</label>
            <p>{player.medical_conditions || 'None'}</p>
          </div>
          <div className="info-item">
            <label>Emergency Contact</label>
            <p>{player.emergency_contact || 'Not provided'}</p>
          </div>
          <div className="info-item">
            <label>Registration Date</label>
            <p>{new Date(player.registration_date).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      {/* Parents Section */}
      {player.player_parents && player.player_parents.length > 0 && (
        <div className="profile-card">
          <h3>👨‍👩‍👦 Parents / Guardians</h3>
          {player.player_parents.map((pp, index) => (
            <div key={index} style={{ marginTop: '10px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
              <strong>{pp.parent.first_name} {pp.parent.last_name}</strong> ({pp.parent.relationship})
              {pp.is_primary_contact && <span className="badge badge-success" style={{ marginLeft: '10px' }}>Primary</span>}
              <p>📞 {pp.parent.phone} • ✉️ {pp.parent.email}</p>
              <p>💼 {pp.parent.occupation || 'N/A'} • 📍 {pp.parent.address || 'N/A'}</p>
            </div>
          ))}
        </div>
      )}

      {/* School Section */}
      {player.school_histories && player.school_histories.length > 0 && (
        <div className="profile-card">
          <h3>🏫 School</h3>
          {player.school_histories.map((sh, index) => (
            <div key={index} style={{ marginTop: '10px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
              <strong>{sh.school.name}</strong> {sh.is_current && <span className="badge badge-success">Current</span>}
              <p>📚 Class: {sh.class_grade} • 📍 {sh.school.city}, {sh.school.country}</p>
            </div>
          ))}
        </div>
      )}

      {/* Club Section */}
      {player.club_histories && player.club_histories.length > 0 && (
        <div className="profile-card">
          <h3>⚽ Clubs</h3>
          {player.club_histories.map((ch, index) => (
            <div key={index} style={{ marginTop: '10px', padding: '10px', background: '#f8f9fa', borderRadius: '8px' }}>
              <strong>{ch.club.name}</strong> {ch.is_current && <span className="badge badge-success">Current</span>}
              <p>🏷️ Jersey #{ch.jersey_number || 'N/A'} • League: {ch.club.league}</p>
              <p>📅 Signed: {ch.signing_date} {ch.contract_end_date && `→ ${ch.contract_end_date}`}</p>
            </div>
          ))}
        </div>
      )}

      {/* Statistics Section */}
      {summary && (
        <div className="profile-card">
          <h3>📊 Season Statistics</h3>
          <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))' }}>
            <div className="stat-card">
              <h3>Appearances</h3>
              <div className="number">{summary.total_appearances}</div>
            </div>
            <div className="stat-card">
              <h3>Goals</h3>
              <div className="number">{summary.total_goals}</div>
            </div>
            <div className="stat-card">
              <h3>Assists</h3>
              <div className="number">{summary.total_assists}</div>
            </div>
            <div className="stat-card">
              <h3>Minutes</h3>
              <div className="number">{summary.total_minutes}</div>
            </div>
            <div className="stat-card">
              <h3>Avg Rating</h3>
              <div className="number">{summary.average_rating}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PlayerProfile;