import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://api.onebrand.live/api', // Adjust the base URL as needed
  // baseURL: 'http://127.0.0.1:8000/api/', // Adjust the base URL as needed
  headers: {
    'Content-Type': 'application/json',
  },
});

// 🔐 Add request interceptor to include token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token'); // or sessionStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// (Optional) Response interceptor for 401, token refresh logic, etc.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn('Unauthorized! Redirect to login or refresh token.');
      // Handle logout or refresh here if needed
    }
    return Promise.reject(error);
  }
);

export default apiClient;
