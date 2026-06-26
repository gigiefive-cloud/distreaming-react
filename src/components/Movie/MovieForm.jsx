import { useState, useEffect } from 'react'
import Input from '../UI/Input'
import Button from '../UI/Button'

const MovieForm = ({ initialData, onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    director: '',
    duration: '',
    rating: '',
    release_year: '',
    category_id: '',
    thumbnail: '',
    ...initialData
  })
  
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      <Input
        label="Judul Film"
        name="title"
        value={formData.title}
        onChange={handleChange}
        error={errors.title}
        required
      />
      
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">Sinopsis</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          className="w-full px-4 py-3 rounded-lg bg-dark-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
          required
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Sutradara"
          name="director"
          value={formData.director}
          onChange={handleChange}
        />
        
        <Input
          label="Durasi (menit)"
          name="duration"
          type="number"
          value={formData.duration}
          onChange={handleChange}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Rating (0-10)"
          name="rating"
          type="number"
          step="0.1"
          min="0"
          max="10"
          value={formData.rating}
          onChange={handleChange}
          error={errors.rating}
          required
        />
        
        <Input
          label="Tahun Rilis"
          name="release_year"
          type="number"
          min="1900"
          max={new Date().getFullYear() + 1}
          value={formData.release_year}
          onChange={handleChange}
          required
        />
      </div>
      
      <Input
        label="Genre ID"
        name="category_id"
        type="number"
        value={formData.category_id}
        onChange={handleChange}
        error={errors.category_id}
        required
      />
      
      <Input
        label="URL Thumbnail"
        name="thumbnail"
        type="url"
        value={formData.thumbnail}
        onChange={handleChange}
        placeholder="https://placehold.co/600x400/..."
      />
      
      <Button 
        type="submit" 
        variant="primary" 
        className="w-full"
        disabled={loading}
      >
        {loading ? '⏳ Memproses...' : '💾 Simpan Film'}
      </Button>
    </form>
  )
}

export default MovieForm