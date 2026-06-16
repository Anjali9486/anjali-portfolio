import axios from 'axios';

// In dev, Vite proxy forwards /api → localhost:5000
// In production (Vercel), VITE_API_URL points to the Render backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
});

export default api;
