import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import { useSnackbar } from 'notistack';

const DeleteBook = () => {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:5555/books/${id}`)
      .then((res) => {
        setBook(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch book.');
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    setLoading(true);
    setError('');
    try {
      await axios.delete(`http://localhost:5555/books/${id}`);
      enqueueSnackbar('Book deleted successfully!', { variant: 'success' });
      navigate('/');
    } catch {
      setError('Failed to delete book.');
      enqueueSnackbar('Failed to delete book.', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto">
        <BackButton className="mr-3 mt-3" />
        <div className="flex items-center mb-6 relative">
          <h1 className="text-3xl font-bold text-gray-800 absolute left-1/2 transform -translate-x-1/2 w-full text-center">Delete Book</h1>
        </div>
        {loading ? (
          <div className="text-center text-gray-500">Loading...</div>
        ) : error ? (
          <div className="text-red-500">{error}</div>
        ) : book ? (
          <div className="bg-white shadow-lg rounded-lg p-8">
            <p className="mb-4 text-gray-700">Are you sure you want to delete the following book?</p>
            <div className="mb-4">
              <span className="font-semibold">Title:</span> {book.title}<br />
              <span className="font-semibold">Author:</span> {book.author}<br />
              <span className="font-semibold">Published Year:</span> {book.publishedYear}
            </div>
            <button
              onClick={handleDelete}
              className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
              disabled={loading}
            >
              {loading ? 'Deleting...' : 'Delete Book'}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default DeleteBook