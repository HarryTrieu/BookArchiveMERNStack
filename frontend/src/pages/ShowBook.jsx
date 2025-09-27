import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import Spinner from '../components/Spinner'
import BackButton from '../components/BackButton'

const ShowBook = () => {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:5555/books/${id}`)
      .then((res) => {
        setBook(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  return (
    <div className="p-4 min-h-screen bg-gray-50">
      <BackButton/>
      <div className="max-w-md mx-auto">
        <div className="flex items-center mb-6 relative">
          <h1 className="text-3xl font-bold text-gray-800 absolute left-1/2 transform -translate-x-1/2 w-full text-center mb-4">Book Details</h1>
        </div>
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Spinner />
          </div>
        ) : (
          <div className="bg-white shadow-lg rounded-lg p-8">
            <div className="mb-4">
              <h2 className="text-xl font-semibold text-gray-700 mb-2">{book.title}</h2>
              <p className="text-gray-500 italic">by {book.author}</p>
            </div>
            <div className="space-y-2">
              <div>
                <span className="font-medium text-gray-600">Published Year:</span>
                <span className="ml-2 text-gray-800">{book.publishedYear}</span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Created At:</span>
                <span className="ml-2 text-gray-800">{book.createdAt ? new Date(book.createdAt).toLocaleString() : '-'}</span>
              </div>
              <div>
                <span className="font-medium text-gray-600">Updated At:</span>
                <span className="ml-2 text-gray-800">{book.updatedAt ? new Date(book.updatedAt).toLocaleString() : '-'}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ShowBook