import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // Penting untuk Sanctum
});

// Request interceptor: attach token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const { response } = error;

    // 401 Unauthorized → clear token & redirect
    if (response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
      return Promise.reject(new Error('Sesi berakhir, silakan login kembali'));
    }

    // 422 Validation Error
    if (response?.status === 422) {
      const errors = response.data.errors;
      const firstError = errors ? Object.values(errors).flat()[0] : 'Validasi gagal';
      return Promise.reject(new Error(firstError));
    }

    // 404 Not Found
    if (response?.status === 404) {
      return Promise.reject(new Error('Data tidak ditemukan'));
    }

    // Generic error
    return Promise.reject(
      new Error(response?.data?.message || 'Terjadi kesalahan pada server')
    );
  }
);

export default api;