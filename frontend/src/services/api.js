import axios from 'axios';

const api = axios.create({
  baseURL: '/', 
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  logout: () => api.post('/api/auth/logout'),
};

// Users API
export const usersAPI = {
  getAllUsers: () => api.get('/api/users'),
  get: (username) => api.get(`/api/users/${username}`),
};

// Messages API
export const messagesAPI = {
  sendMessage: (data) => api.post('/api/messages/send', data),
  getConversation: (username) => api.get(`/api/messages/conversation/${username}`),
  getAllConversations: () => api.get('/api/messages/conversations'),
};

export default api;
