import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const message = error.response?.data?.error || error.message || 'An error occurred';
    console.error('API Error:', message);
    return Promise.reject(new Error(message));
  }
);

// Stock API
export const stockAPI = {
  search: (query) => api.get(`/stocks/search?query=${query}`),
  getQuote: (symbol) => api.get(`/stocks/${symbol}`),
  getDetails: (symbol) => api.get(`/stocks/${symbol}/details`),
  getHistory: (symbol, range = '1M') => api.get(`/stocks/${symbol}/history?range=${range}`),
  getIndicators: (symbol) => api.get(`/stocks/${symbol}/indicators`),
};

// Portfolio API
export const portfolioAPI = {
  getAll: () => api.get('/portfolio'),
  getAnalysis: () => api.get('/portfolio/analysis'),
  add: (data) => api.post('/portfolio', data),
  update: (id, data) => api.put(`/portfolio/${id}`, data),
  delete: (id) => api.delete(`/portfolio/${id}`),
};

// Insights API
export const insightsAPI = {
  generate: (type, symbols = []) => api.post('/insights/generate', { type, symbols }),
  getHistory: (type, limit = 10) => api.get(`/insights/history?type=${type || ''}&limit=${limit}`),
  ask: (question, symbols = []) => api.post('/insights/ask', { question, symbols }),
};

export default api;

