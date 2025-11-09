import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // adjust if your backend runs on a different port or deployed URL
});

export default api;
