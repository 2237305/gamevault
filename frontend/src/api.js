import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // send cookies (session)
});

// ── Auth ─────────────────────────────────────────────────────────────────────
export const registerUser  = (data) => API.post('/auth/register', data);
export const loginUser     = (data) => API.post('/auth/login', data);
export const logoutUser    = ()     => API.post('/auth/logout');
export const getMe         = ()     => API.get('/auth/me');

// ── Games ─────────────────────────────────────────────────────────────────────
export const getGames      = (params) => API.get('/games', { params });
export const getGame       = (id)     => API.get(`/games/${id}`);
export const createGame    = (data)   => API.post('/games', data);
export const updateGame    = (id, data) => API.put(`/games/${id}`, data);
export const deleteGame    = (id)     => API.delete(`/games/${id}`);

export default API;
