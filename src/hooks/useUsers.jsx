import { useState, useCallback } from 'react';
import api from '../services/api';

const ITEMS_PER_PAGE = 8;

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    hasNext: false,
    hasPrev: false,
  });

  const fetchUsers = useCallback(async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/users?page=${page}&per_page=${ITEMS_PER_PAGE}`);
      const { data, meta } = response.data;
      
      setUsers(data);
      setPagination({
        currentPage: meta.current_page,
        totalPages: meta.last_page,
        totalItems: meta.total,
        hasNext: meta.current_page < meta.last_page,
        hasPrev: meta.current_page > 1,
      });
      setLoading(false);
      return { success: true };
    } catch (err) {
      setLoading(false);
      const message = err.response?.data?.message || 'Gagal memuat data user';
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  const fetchUserById = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/users/${id}`);
      setUser(response.data.data);
      setLoading(false);
      return { success: true, data: response.data.data };
    } catch (err) {
      setLoading(false);
      const message = err.response?.data?.message || 'Gagal memuat detail user';
      setError(message);
      return { success: false, error: message };
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);
  const clearUser = useCallback(() => setUser(null), []);

  return {
    users,
    user,
    loading,
    error,
    pagination,
    fetchUsers,
    fetchUserById,
    clearError,
    clearUser,
  };
};