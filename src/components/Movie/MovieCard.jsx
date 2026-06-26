import React from 'react';
import { Link } from 'react-router-dom';
import RatingBadge from './RatingBadge';

const MovieCard = ({ movie }) => {
  const { id, title, description, rating, rating_class, release_year, thumbnail, category } = movie;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="h-48 bg-gray-200 flex items-center justify-center">
        {thumbnail ? (
          <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
        ) : (
          <span className="text-gray-400">No Image</span>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800 truncate">{title}</h3>
          <span className="text-sm text-gray-500">{release_year}</span>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{description}</p>
        
        <div className="flex items-center justify-between mb-2">
          <RatingBadge rating={rating} ratingClass={rating_class} />
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
            {category?.name || 'Uncategorized'}
          </span>
        </div>
        
        <Link to={`/movies/${id}`} className="block mt-3 text-center text-blue-600 hover:text-blue-800 font-medium">
          Lihat Detail →
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;