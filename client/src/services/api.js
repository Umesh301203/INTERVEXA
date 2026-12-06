import axios from 'axios';

export const TOKEN_STORAGE_KEY = 'intervexa_token';

const resolveApiBaseUrl = () => {
  const raw = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
  if (!raw) return '/api';

  // When accessed through a Cloudflare Quick Tunnel, route via same-origin /api proxy
  // if VITE_API_URL was left pointing at a local-only loopback backend address.
  if (
    typeof window !== 'undefined' &&
    window.location.hostname.endsWith('.trycloudflare.com') &&
    /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?(?:\/api)?$/i.test(raw)
  ) {
    return '/api';
  }

  return raw.endsWith('/api') ? raw : `${raw}/api`;
};

const API_BASE_URL = resolveApiBaseUrl();

export const resolveMediaUrl = (mediaPath) => {
  const raw = String(mediaPath || '').trim();
  if (!raw) return '';
  if (
    /^https?:\/\//i.test(raw) ||
    raw.startsWith('blob:') ||
    raw.startsWith('data:')
  ) {
    return raw;
  }

  if (API_BASE_URL.endsWith('/api') && raw.startsWith('/api/')) {
    return `${API_BASE_URL}${raw.slice(4)}`;
  }

  if (API_BASE_URL === '/api') {
    return raw.startsWith('/') ? raw : `/${raw}`;
  }

  const originBase = API_BASE_URL.replace(/\/api$/, '');
  return `${originBase}${raw.startsWith('/') ? raw : `/${raw}`}`;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
});

export const getStoredToken = () => {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
};

export const setStoredToken = (token) => {
  try {
    if (token) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
};

api.interceptors.request.use(
  (config) => {
    const token = getStoredToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (config.data instanceof FormData && config.headers) {
      if (typeof config.headers.delete === 'function') {
        config.headers.delete('Content-Type');
      } else {
        delete config.headers['Content-Type'];
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authApi = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  me: () => api.get('/auth/me'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, payload) =>
    api.post(`/auth/reset-password/${encodeURIComponent(token)}`, payload),
};

export const adminApi = {
  getSummary: () => api.get('/admin/summary'),

  getStreams: (params) => api.get('/admin/streams', { params }),
  createStream: (payload) => api.post('/admin/streams', payload),
  updateStream: (id, payload) => api.put(`/admin/streams/${id}`, payload),
  toggleStreamStatus: (id, isActive) =>
    api.patch(`/admin/streams/${id}/status`, { isActive }),
  deleteStream: (id) => api.delete(`/admin/streams/${id}`),

  getSubjects: (params) => api.get('/admin/subjects', { params }),
  createSubject: (payload) => api.post('/admin/subjects', payload),
  updateSubject: (id, payload) => api.put(`/admin/subjects/${id}`, payload),
  toggleSubjectStatus: (id, isActive) =>
    api.patch(`/admin/subjects/${id}/status`, { isActive }),
  deleteSubject: (id) => api.delete(`/admin/subjects/${id}`),

  getTopics: (params) => api.get('/admin/topics', { params }),
  createTopic: (payload) => api.post('/admin/topics', payload),
  updateTopic: (id, payload) => api.put(`/admin/topics/${id}`, payload),
  toggleTopicStatus: (id, isActive) =>
    api.patch(`/admin/topics/${id}/status`, { isActive }),
  deleteTopic: (id) => api.delete(`/admin/topics/${id}`),

  getQuestions: (params) => api.get('/admin/questions', { params }),
  createQuestion: (payload) => api.post('/admin/questions', payload),
  updateQuestion: (id, payload) => api.put(`/admin/questions/${id}`, payload),
  toggleQuestionStatus: (id, isActive) =>
    api.patch(`/admin/questions/${id}/status`, { isActive }),
  deleteQuestion: (id) => api.delete(`/admin/questions/${id}`),
};

export const catalogApi = {
  getOptions: () => api.get('/catalog/options'),
  getStreams: (params) => api.get('/catalog/streams', { params }),
  getSubjects: (params) => api.get('/catalog/subjects', { params }),
  getTopics: (params) => api.get('/catalog/topics', { params }),
  getQuestions: (params) => api.get('/catalog/questions', { params }),
};

export const interviewApi = {
  checkAvailability: (params) => api.get('/interviews/availability', { params }),
  start: (payload) => api.post('/interviews/start', payload),
  getActive: (id) => api.get(`/interviews/${id}`),
  saveAnswer: (id, payload) => api.patch(`/interviews/${id}/answers`, payload),
  submit: (id, payload) => api.post(`/interviews/${id}/submit`, payload),
  getResult: (id) => api.get(`/interviews/${id}/result`),
  getHistory: (params) => api.get('/interviews/history', { params }),
};

export const studentApi = {
  getDashboard: () => api.get('/student/dashboard'),
  getAnalytics: () => api.get('/student/analytics'),
  getProfile: () => api.get('/student/profile'),
  updateProfile: (payload) => api.put('/student/profile', payload),
  uploadProfilePicture: (formData, onUploadProgress) =>
    api.post('/student/profile/picture', formData, {
      onUploadProgress,
    }),
  removeProfilePicture: () => api.delete('/student/profile/picture'),
  updateOnboarding: (status) => api.patch('/student/onboarding', { status }),
};

export const resumeApi = {
  list: () => api.get('/resumes'),
  upload: (formData, onUploadProgress) =>
    api.post('/resumes', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress,
    }),
  setActive: (id) => api.patch(`/resumes/${id}/active`),
  analyze: (id) => api.get(`/resumes/${id}/analysis`),
  getActiveInsights: () => api.get('/resumes/active/insights'),
  getInsights: (id) => api.get(`/resumes/${id}/insights`),
  downloadBlob: (id, preview = false) =>
    api.get(`/resumes/${id}/download`, {
      params: preview ? { preview: 'true' } : undefined,
      responseType: 'blob',
    }),
  remove: (id) => api.delete(`/resumes/${id}`),
};

export const getApiErrorMessage = (error, fallback = 'Something went wrong.') => {
  return error?.response?.data?.message || error?.message || fallback;
};

export default api;
