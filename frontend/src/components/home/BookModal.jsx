import React from 'react';

const BookModal = ({ book, open, onClose }) => {
  if (!open || !book) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/30 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl font-bold focus:outline-none"
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-2 text-center">{book.title}</h2>
        <p className="text-gray-600 mb-1 text-center">Author: {book.author}</p>
        <p className="text-gray-500 mb-4 text-center">Year: {book.publishedYear}</p>
        <div className="space-y-2 text-sm text-gray-700">
          <div><span className="font-medium">Created At:</span> {book.createdAt ? new Date(book.createdAt).toLocaleString() : '-'}</div>
          <div><span className="font-medium">Updated At:</span> {book.updatedAt ? new Date(book.updatedAt).toLocaleString() : '-'}</div>
        </div>
      </div>
    </div>
  );
};

export default BookModal;
