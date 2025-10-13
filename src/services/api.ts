import axios, { AxiosError } from 'axios';
import { authService } from './authService';

// API Base URL from environment variable or default
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:9091';

// Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor - Add JWT token to requests
api.interceptors.request.use(
  (config) => {
    // Try to get token from either 'jwtToken' or 'token' key
    const token = localStorage.getItem('jwtToken') || localStorage.getItem('token');
    
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor - Handle token refresh and errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // If error is 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        
        if (refreshToken) {
          // Try to refresh the token
          const response = await axios.post(`${API_BASE_URL}/auth/refresh-token`, {
            refreshToken,
          });

          const data = response.data.data || response.data;
          const newToken = data.jwtToken || data.token;
          const newRefreshToken = data.refreshTokenDto?.refreshToken || data.refreshToken;

          // Store new tokens
          localStorage.setItem('jwtToken', newToken);
          localStorage.setItem('token', newToken);
          
          if (newRefreshToken) {
            localStorage.setItem('refreshToken', newRefreshToken);
          }

          // Update the authorization header
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }

          // Retry the original request
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, logout user
        console.error('Token refresh failed, logging out...');
        authService.logout();
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    // If error is 403, user doesn't have permission
    if (error.response?.status === 403) {
      console.error('Access forbidden - insufficient permissions');
      window.location.href = '/unauthorized';
    }

    return Promise.reject(error);
  }
);

export default api;
