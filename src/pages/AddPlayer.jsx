// frontend/src/pages/AddPlayer.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPlayer, getClubs, getSchools, getParents } from '../services/api';

function AddPlayer() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [clubs, setClubs] = useState([]);
  const [schools, setSchools] = useState([]);
  const [parents, setParents] = useState([]);

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    date_of_birth: '',
    gender: 'M',
    nationality: 'Ugandan',
    contact_phone: '',
    contact_email: '',
    medical_conditions: '',
    emergency_contact: '',
    active: true,
    club_id: '',
    signing_date: '',
    contract_end_date: '',
    jersey_number: '',
    school_id: '',
    class_grade: '',
    start_date: '',
    parent_id: '',
    is_primary_contact: true
  });

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [clubsRes, schoolsRes, parentsRes] = await Promise.all([
          getClubs(),
          getSchools(),
          getParents()
        ]);
        setClubs(clubsRes.data);
        setSchools(schoolsRes.data);
        setParents(parentsRes.data);
      } catch (err) {
        console.error('Error fetching options:', err);
      }
    };
    fetchOptions();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const payload = {
        first_name: formData.first_name,
        last_name: formData.last_name,
        date_of_birth: formData.date_of_birth,
        gender: formData.gender,
        nationality: formData.nationality,
        contact_phone: formData.contact_phone,
        contact_email: formData.contact_email,
        medical_conditions: formData.medical_conditions,
        emergency_contact: formData.emergency_contact,
        active: formData.active,
        club_histories: formData.club_id ? [{
          club_id: parseInt(formData.club_id),
          signing_date: formData.signing_date,
          contract_end_date: formData.contract_end_date || null,
          is_current: true,
          jersey_number: formData.jersey_number ? parseInt(formData.jersey_number) : null
        }] : [],
        school_histories: formData.school_id ? [{
          school_id: parseInt(formData.school_id),
          class_grade: formData.class_grade,
          start_date: formData.start_date,
          is_current: true
        }] : [],
        player_parents: formData.parent_id ? [{
          parent_id: parseInt(formData.parent_id),
          is_primary_contact: formData.is_primary_contact
        }] : []
      };

      await createPlayer(payload);
      setSuccess('✅ Player registered successfully!');
      setFormData(prev => ({
        ...prev,
        first_name: '',
        last_name: '',
        date_of_birth: '',
        contact_phone: '',
        contact_email: '',
        medical_conditions: '',
        emergency_contact: '',
        club_id: '',
        signing_date: '',
        contract_end_date: '',
        jersey_number: '',
        school_id: '',
        class_grade: '',
        start_date: '',
        parent_id: ''
      }));
      setTimeout(() => navigate('/players'), 2000);
    } catch (err) {
      console.error('Error creating player:', err);
      setError('❌ Failed to register player. Please check all fields.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px' }}>📝 Register New Player</h2>

      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <div className="profile-card">
        <form onSubmit={handleSubmit}>
          <h3>👤 Personal Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label>First Name *</label>
              <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Last Name *</label>
              <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Date of Birth *</label>
              <input type="date" name="date_of_birth" value={formData.date_of_birth} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange}>
                <option value="M">Male</option>
                <option value="F">Female</option>
                <option value="O">Other</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Nationality</label>
              <input type="text" name="nationality" value={formData.nationality} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="text" name="contact_phone" value={formData.contact_phone} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="contact_email" value={formData.contact_email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Medical Conditions</label>
            <textarea name="medical_conditions" value={formData.medical_conditions} onChange={handleChange} rows="2" />
          </div>
          <div className="form-group">
            <label>Emergency Contact</label>
            <input type="text" name="emergency_contact" value={formData.emergency_contact} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>
              <input type="checkbox" name="active" checked={formData.active} onChange={handleChange} />
              Active Player
            </label>
          </div>

          <hr style={{ margin: '30px 0' }} />

          <h3>⚽ Club Details</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Club</label>
              <select name="club_id" value={formData.club_id} onChange={handleChange}>
                <option value="">Select Club (Optional)</option>
                {clubs.map(club => (
                  <option key={club.id} value={club.id}>{club.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Jersey Number</label>
              <input type="number" name="jersey_number" value={formData.jersey_number} onChange={handleChange} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Signing Date</label>
              <input type="date" name="signing_date" value={formData.signing_date} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Contract End Date</label>
              <input type="date" name="contract_end_date" value={formData.contract_end_date} onChange={handleChange} />
            </div>
          </div>

          <hr style={{ margin: '30px 0' }} />

          <h3>🏫 School Details</h3>
          <div className="form-row">
            <div className="form-group">
              <label>School</label>
              <select name="school_id" value={formData.school_id} onChange={handleChange}>
                <option value="">Select School (Optional)</option>
                {schools.map(school => (
                  <option key={school.id} value={school.id}>{school.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Class/Grade</label>
              <input type="text" name="class_grade" value={formData.class_grade} onChange={handleChange} placeholder="e.g. S.2" />
            </div>
          </div>
          <div className="form-group">
            <label>Start Date</label>
            <input type="date" name="start_date" value={formData.start_date} onChange={handleChange} />
          </div>

          <hr style={{ margin: '30px 0' }} />

          <h3>👨‍👩‍👦 Parent/Guardian</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Parent/Guardian</label>
              <select name="parent_id" value={formData.parent_id} onChange={handleChange}>
                <option value="">Select Parent (Optional)</option>
                {parents.map(parent => (
                  <option key={parent.id} value={parent.id}>{parent.first_name} {parent.last_name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>
                <input type="checkbox" name="is_primary_contact" checked={formData.is_primary_contact} onChange={handleChange} />
                Primary Contact
              </label>
            </div>
          </div>

          <button type="submit" className="btn btn-success" disabled={loading} style={{ marginTop: '20px' }}>
            {loading ? 'Registering...' : '✅ Register Player'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPlayer;