import React from 'react';

const RatingBadge = ({ rating, ratingClass }) => {
  const badgeStyles = {
    'Top Rated': 'bg-yellow-500 text-yellow-900',
    'Popular': 'bg-green-500 text-green-900',
    'Regular': 'bg-gray-400 text-gray-800',
  };

  const style = badgeStyles[ratingClass] || badgeStyles['Regular'];

  return (
    <div className="flex items-center gap-2">
      <span className="text-lg font-bold">{rating}</span>
      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${style}`}>
        {ratingClass}
      </span>
    </div>
  );
};

export default RatingBadge;