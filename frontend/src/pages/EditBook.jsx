import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import { useSnackbar } from 'notistack';

const EditBook = () => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [publishedYear, setPublishedYear] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar();
  const { id } = useParams()

  useEffect(() => {
    setLoading(true)
    axios
      .get(`http://localhost:5555/books/${id}`)
      .then((res) => {
        setTitle(res.data.title)
        setAuthor(res.data.author)
        setPublishedYear(res.data.publishedYear)
        setLoading(false)
      })
      .catch(() => {
        setError('Failed to fetch book.')
        setLoading(false)
      })
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await axios.put(`http://localhost:5555/books/${id}`, {
        title,
        author,
        publishedYear: Number(publishedYear),
      })
      enqueueSnackbar('Book updated successfully!', { variant: 'success' });
      navigate('/')
    } catch {
      setError('Failed to update book.')
      enqueueSnackbar('Failed to update book.', { variant: 'error' });
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-4 min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto">
        <BackButton className="mr-3 mt-3" />
        <div className="flex items-center mb-6 relative">
          <h1 className="text-3xl font-bold text-gray-800 absolute left-1/2 transform -translate-x-1/2 w-full text-center">
            Edit Book
          </h1>
        </div>
        {loading ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg rounded-lg p-8 space-y-6"
          >
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Title
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Author
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Published Year
              </label>
              <input
                type="number"
                className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={publishedYear}
                onChange={(e) => setPublishedYear(e.target.value)}
                required
              />
            </div>
            {error && <div className="text-red-500">{error}</div>}
            <button
              type="submit"
              className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default EditBook