import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8082/api',
});

// Attach JWT on every request if it exists
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Handle expired or forbidden responses in one place
API.interceptors.response.use(
  response => response,
  error => {
    const status = error.response?.status;
    if (status === 401 || status === 403) {
      // Clean up bad token
      localStorage.removeItem('token');
      // Inform the user
      window.alert('Session expired or unauthorized. Please log in again.');
      // Force navigation to login page
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default API;
