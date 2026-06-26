import React, { useEffect, useState } from 'react';
import { useMovies } from '../../hooks/useMovies';
import { useCategories } from '../../hooks/useCategories';
import MovieCard from './MovieCard';

const MovieList = () => {
  const { movies, loading, error, getMovies } = useMovies();
  const { categories, getCategories } = useCategories();
  
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [order, setOrder] = useState('desc');

  useEffect(() => {
    getCategories();
    getMovies();
  }, [getMovies, getCategories]);

  const handleSearch = () => {
    const filters = {};
    if (search.trim()) filters.search = search.trim();
    if (selectedCategory) filters.category_id = selectedCategory;
    if (sortBy) {
      filters.sort_by = sortBy;
      filters.order = order;
    }
    getMovies(filters);
  };

  const handleReset = () => {
    setSearch('');
    setSelectedCategory('');
    setSortBy('created_at');
    setOrder('desc');
    getMovies();
  };

  if (loading && movies.length === 0) {
    return <div className="text-center py-10">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cari Film</label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Judul film..."
              className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Semua Kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Urutkan</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="created_at">Terbaru</option>
              <option value="rating">Rating</option>
              <option value="title">Judul</option>
              <option value="release_year">Tahun Rilis</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Arah</label>
            <select
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="desc">Menurun</option>
              <option value="asc">Menaik</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <button onClick={handleSearch} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            Terapkan
          </button>
          <button onClick={handleReset} className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400">
            Reset
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {movies.length === 0 ? (
        <div className="text-center py-10 text-gray-500">Tidak ada film ditemukan</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieList;