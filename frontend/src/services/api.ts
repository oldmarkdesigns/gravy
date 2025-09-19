import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    // For development, don't throw errors for missing API
    if (error.code === 'ERR_NETWORK' || error.response?.status === 404) {
      console.warn('API endpoint not available:', error.config?.url);
      return Promise.resolve({ data: [] });
    }
    return Promise.reject(error);
  }
);

// Market Data API
export const getCandles = (symbol: string, interval: string = '1m', limit: number = 100) =>
  api.get(`/api/v1/market/candles/${symbol}`, {
    params: { interval, limit }
  });

export const getTicks = (symbol: string, limit: number = 100) =>
  api.get(`/api/v1/market/ticks/${symbol}`, {
    params: { limit }
  });

export const getIndicators = (symbol: string, indicatorName?: string, limit: number = 100) =>
  api.get(`/api/v1/market/indicators/${symbol}`, {
    params: { indicator_name: indicatorName, limit }
  });

export const getSymbols = () =>
  api.get('/api/v1/market/symbols');

export const subscribeToSymbol = (symbol: string) =>
  api.post(`/api/v1/market/subscribe/${symbol}`);

export const unsubscribeFromSymbol = (symbol: string) =>
  api.delete(`/api/v1/market/subscribe/${symbol}`);

// Alerts API
export const getRecentAlerts = (symbol?: string, limit: number = 50) =>
  api.get('/api/v1/alerts/recent', {
    params: { symbol, limit }
  });

export const getAlertRules = (symbol?: string) =>
  api.get('/api/v1/alerts/rules', {
    params: { symbol }
  });

export const createAlertRule = (rule: any) =>
  api.post('/api/v1/alerts/rules', rule);

export const updateAlertRule = (ruleId: string, rule: any) =>
  api.put(`/api/v1/alerts/rules/${ruleId}`, rule);

export const deleteAlertRule = (ruleId: string) =>
  api.delete(`/api/v1/alerts/rules/${ruleId}`);

export const enableAlertRule = (ruleId: string) =>
  api.post(`/api/v1/alerts/rules/${ruleId}/enable`);

export const disableAlertRule = (ruleId: string) =>
  api.post(`/api/v1/alerts/rules/${ruleId}/disable`);

export const getAlertStats = () =>
  api.get('/api/v1/alerts/stats');

// Signals API
export const getRecentSignals = (symbol?: string, signalType?: string, limit: number = 50) =>
  api.get('/api/v1/signals/recent', {
    params: { symbol, signal_type: signalType, limit }
  });

export const getSignalRules = (symbol?: string) =>
  api.get('/api/v1/signals/rules', {
    params: { symbol }
  });

export const createSignalRule = (rule: any) =>
  api.post('/api/v1/signals/rules', rule);

export const updateSignalRule = (ruleId: string, rule: any) =>
  api.put(`/api/v1/signals/rules/${ruleId}`, rule);

export const deleteSignalRule = (ruleId: string) =>
  api.delete(`/api/v1/signals/rules/${ruleId}`);

export const getRuleTemplates = () =>
  api.get('/api/v1/signals/templates');

export const testSignalRule = (ruleId: string, testData: any) =>
  api.post(`/api/v1/signals/rules/${ruleId}/test`, testData);

export const getSignalStats = () =>
  api.get('/api/v1/signals/stats');

// Indicators API
export const getAvailableIndicators = () =>
  api.get('/api/v1/indicators/available');

export const getIndicatorsForSymbol = (symbol: string, indicatorName?: string, limit: number = 100) =>
  api.get(`/api/v1/indicators/${symbol}`, {
    params: { indicator_name: indicatorName, limit }
  });

export const calculateIndicator = (request: any) =>
  api.post('/api/v1/indicators/calculate', request);

export const getIndicatorCategories = () =>
  api.get('/api/v1/indicators/categories');

// Health check
export const getHealthStatus = () =>
  api.get('/health');

export default api;

