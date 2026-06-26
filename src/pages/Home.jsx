import React from 'react';
import MovieList from '../components/Movie/MovieList';

const Home = () => {
  return (
    <div>
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            diStreaming Platform
          </h1>
          <p className="text-blue-100">
            Jelajahi koleksi film terbaik dengan rating klasifikasi
          </p>
        </div>
      </div>
      
      <MovieList />
    </div>
  );
};

export default Home;