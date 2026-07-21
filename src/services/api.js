// frontend/src/services/api.js

import axios from 'axios';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- Player APIs ---
export const getPlayers = (params = {}) => api.get('/players/', { params });
export const getPlayer = (id) => api.get(`/players/${id}/`);
export const getPlayerFullProfile = (id) => api.get(`/players/${id}/full_profile/`);
export const getPlayerStatsSummary = (id) => api.get(`/players/${id}/stats_summary/`);
export const createPlayer = (data) => api.post('/players/', data);
export const updatePlayer = (id, data) => api.put(`/players/${id}/`, data);
export const deletePlayer = (id) => api.delete(`/players/${id}/`);

// --- Club APIs ---
export const getClubs = () => api.get('/clubs/');
export const createClub = (data) => api.post('/clubs/', data);

// --- School APIs ---
export const getSchools = () => api.get('/schools/');
export const createSchool = (data) => api.post('/schools/', data);

// --- Parent APIs ---
export const getParents = () => api.get('/parents/');
export const createParent = (data) => api.post('/parents/', data);

// --- Game APIs ---
export const getGames = () => api.get('/games/');
export const createGame = (data) => api.post('/games/', data);

// --- Stats APIs ---
export const getStats = (params = {}) => api.get('/stats/', { params });
export const createStat = (data) => api.post('/stats/', data);

export default api;