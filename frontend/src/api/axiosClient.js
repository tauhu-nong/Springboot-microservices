import axios from 'axios';
import keycloak from '../auth/keycloak';

const axiosClient = axios.create({
  baseURL: 'http://localhost:8087', // Replace with your API gateway URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
axiosClient.interceptors.request.use(
  async (config) => {
    if (keycloak.authenticated && keycloak.token) {
      // Refresh token if it's about to expire
      try {
        await keycloak.updateToken(30);
      } catch (error) {
        console.warn('Token refresh failed:', error);
      }
      config.headers.Authorization = `Bearer ${keycloak.token}`;
      console.log('Request with token to:', config.url);
    } else {
      console.warn('No token - keycloak.authenticated:', keycloak.authenticated);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.status, error.config?.url);
    return Promise.reject(error);
  }
);

export default axiosClient;
