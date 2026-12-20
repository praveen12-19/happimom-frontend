import axios from 'axios';
import { API_BASE_URL } from './config';

// Ready for backend integration
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Response interceptor for consistent error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.warn('API Error, falling back to mock state:', error.message);
    return Promise.reject(error);
  }
);

export default api;
