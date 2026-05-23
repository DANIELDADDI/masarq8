// src/config/axios.js
import axios from 'axios';

// Create axios instance
const API = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1',
      headers: {
            'Content-Type': 'application/json',
      },
});

// Request interceptor - Add token to headers
API.interceptors.request.use(
      (config) => {
            const token = localStorage.getItem('token');
            if (token) {
                  config.headers.Authorization = `Bearer ${token}`;
            }
            return config;
      },
      (error) => {
            return Promise.reject(error);
      }
);

// Response interceptor - Handle errors
API.interceptors.response.use(
      (response) => response,
      (error) => {
            if (error.response?.status === 401) {
                  // Token expired or invalid
                  localStorage.removeItem('token');
                  localStorage.removeItem('user');
                  window.location.href = '/login';
            }
            return Promise.reject(error);
      }
);

export default API;