import { Link } from 'react-router-dom'
import Button from '../UI/Button'
import Badge from '../UI/Badge'
import RatingBadge from './RatingBadge'

const MovieDetail = ({ movie, onDelete }) => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Poster */}
        <div className="relative aspect-[2/3] rounded-xl overflow-hidden">
          <img 
            src={movie.thumbnail || 'https://placehold.co/600x900/1e293b/white?text=No+Image'} 
            alt={movie.title}
            className="w-full h-full object-cover"
          />
        </div>
        
        {/* Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-4">{movie.title}</h1>
            <RatingBadge rating={movie.rating} ratingClass={movie.rating_class} />
          </div>
          
          <div className="space-y-3 text-gray-300">
            <p><span className="text-gray-500">Genre:</span> {movie.genre?.name}</p>
            <p><span className="text-gray-500">Tahun:</span> {movie.release_year}</p>
            {movie.director && <p><span className="text-gray-500">Sutradara:</span> {movie.director}</p>}
            {movie.duration && <p><span className="text-gray-500">Durasi:</span> {movie.duration}</p>}
          </div>
          
          <div className="glass-effect rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-2">Sinopsis</h3>
            <p className="text-gray-300 leading-relaxed">{movie.description}</p>
          </div>
          
          <div className="flex gap-4">
            <Link to={`/edit-movie/${movie.id}`} className="flex-1">
              <Button variant="primary" className="w-full">✏️ Edit Film</Button>
            </Link>
            <Button variant="danger" className="flex-1" onClick={onDelete}>
              🗑️ Hapus Film
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetail