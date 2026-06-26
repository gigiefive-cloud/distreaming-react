import { useState, useCallback } from 'react';
import api from '../services/api';

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getCategories = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/categories');
      const catData = response.data.data || [];
      setCategories(catData);
      return catData;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  return { categories, loading, error, getCategories };
};

export default useCategories;