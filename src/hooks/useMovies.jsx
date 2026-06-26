import { useState, useCallback } from 'react';
import api from '../services/api';

export const useMovies = () => {
  const [movies, setMovies] = useState([]);
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getMovies = useCallback(async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/movies', { params: filters });
      const movieData = response.data.data || [];
      setMovies(movieData);
      return movieData;
    } catch (err) {
      setError(err.message);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const getMovie = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/movies/${id}`);
      const movieData = response.data.data;
      setMovie(movieData);
      return movieData;
    } catch (err) {
      setError(err.message);
      setMovie(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { movies, movie, loading, error, getMovies, getMovie };
};

export default useMovies;