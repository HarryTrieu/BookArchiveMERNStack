import React from 'react';
import { BsEye, BsInfoCircle } from 'react-icons/bs';
import { AiOutlineEdit } from 'react-icons/ai';
import { MdDelete } from 'react-icons/md';

const BookCard = ({ book, onModal, onInfo, onEdit, onDelete }) => (
  <div className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between h-full">
    <div>
      <h2 className="text-xl font-bold mb-2">{book.title}</h2>
      <p className="text-gray-600 mb-1">Author: {book.author}</p>
      <p className="text-gray-500 mb-2">Year: {book.publishedYear}</p>
    </div>
    <div className="flex justify-end gap-2 mt-4">
      <button onClick={onModal} className="text-indigo-500 hover:text-indigo-700 cursor-pointer" title="Show Modal">
        <BsEye className="text-xl" />
      </button>
      <button onClick={onInfo} className="text-blue-500 hover:text-blue-700 cursor-pointer" title="Show Details">
        <BsInfoCircle className="text-xl" />
      </button>
      <button onClick={onEdit} className="text-green-500 hover:text-green-700 cursor-pointer" title="Edit">
        <AiOutlineEdit className="text-xl" />
      </button>
      <button onClick={onDelete} className="text-red-500 hover:text-red-700 cursor-pointer" title="Delete">
        <MdDelete className="text-xl" />
      </button>
    </div>
  </div>
);

export default BookCard;
