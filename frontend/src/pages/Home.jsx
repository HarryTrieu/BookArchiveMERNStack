
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Spinner from '../components/Spinner';
import { Link, useNavigate } from 'react-router-dom';
import { MdAdd } from 'react-icons/md';
import BookCard from '../components/home/BookCard';
import BookTable from '../components/home/BookTable';
import BookModal from '../components/home/BookModal';

const Home = () => {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [view, setView] = useState('table'); // 'table' or 'card'
    const [modalBook, setModalBook] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const navigate = useNavigate();
    useEffect(() => {
        setLoading(true);
        axios.get("http://localhost:5555/books").then((res) => {
            setBooks(res.data.data);
            setError(null);
            setLoading(false);
        })
        .catch((err) => {
            setError(err.message);
            setLoading(false);
        });
    }, []);

    return (
        <div className='p-4'>
            <div className="flex justify-between items-center">
                <h1 className='text-3xl my-8'>Book List</h1>
                <Link to='/books/create' className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 flex items-center'>
                    <MdAdd className='text-white text-2xl mr-2' /> Add Book
                </Link>
            </div>
            <div className="flex gap-2 mb-4">
                <button
                    className={`px-4 py-2 rounded ${view === 'table' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                    onClick={() => setView('table')}
                >
                    Table View
                </button>
                <button
                    className={`px-4 py-2 rounded ${view === 'card' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
                    onClick={() => setView('card')}
                >
                    Card View
                </button>
            </div>
            {error && (
                <div className="text-red-500 mb-4">Error: {error}</div>
            )}
            {(!loading && books.length === 0) && (
                <div className="text-gray-500 mb-4">No books found.</div>
            )}
            {loading ? (
                <Spinner />
            ) : (
                view === 'table' ? (
                    <BookTable
                        books={books}
                        onModal={(book) => { setModalBook(book); setModalOpen(true); }}
                        onInfo={(book) => navigate(`/books/detailss/${book._id}`)}
                        onEdit={(book) => navigate(`/books/edit/${book._id}`)}
                        onDelete={(book) => navigate(`/books/delete/${book._id}`)}
                    />
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {books.map((book) => (
                            <BookCard
                                key={book._id}
                                book={book}
                                onModal={() => { setModalBook(book); setModalOpen(true); }}
                                onInfo={() => navigate(`/books/detailss/${book._id}`)}
                                onEdit={() => navigate(`/books/edit/${book._id}`)}
                                onDelete={() => navigate(`/books/delete/${book._id}`)}
                            />
                        ))}
                    </div>
                )
            )}
            <BookModal book={modalBook} open={modalOpen} onClose={() => setModalOpen(false)} />
        </div>
    );
}

export default Home