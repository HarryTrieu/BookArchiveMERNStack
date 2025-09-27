import React from 'react';
import { BsEye, BsInfoCircle } from 'react-icons/bs';
import { AiOutlineEdit } from 'react-icons/ai';
import { MdDelete } from 'react-icons/md';

const BookTable = ({ books, onModal, onInfo, onEdit, onDelete }) => (
  <table className='min-w-full bg-white border border-gray-200'>
    <thead>
      <tr>
        <th className='py-2 px-4 border-b border-gray-200'>No</th>
        <th className='py-2 px-4 border-b border-gray-200'>Title</th>
        <th className='py-2 px-4 border-b border-gray-200 max-md:hidden'>Author</th>
        <th className='py-2 px-4 border-b border-gray-200 max-md:hidden'>Published Year</th>
        <th className='py-2 px-4 border-b border-gray-200'>Operation</th>
      </tr>
    </thead>
    <tbody>
      {books.map((book, index) => (
        <tr key={book._id} className='h-8 hover:bg-gray-100'>
          <td className='py-2 px-4 border-b border-gray-200 text-center'>{index + 1}</td>
          <td className='py-2 px-4 border-b border-gray-200'>{book.title}</td>
          <td className='py-2 px-4 border-b border-gray-200 max-md:hidden'>{book.author}</td>
          <td className='py-2 px-4 border-b border-gray-200 max-md:hidden'>{book.publishedYear}</td>
          <td className='py-2 px-4 border-b border-gray-200 flex justify-center gap-4'>
            <button onClick={() => onModal(book)} className='text-indigo-500 hover:text-indigo-700 cursor-pointer' title='Show Modal'>
              <BsEye className='text-xl' />
            </button>
            <button onClick={() => onInfo(book)} className='text-blue-500 hover:text-blue-700 cursor-pointer' title='Show Details'>
              <BsInfoCircle className='text-xl' />
            </button>
            <button onClick={() => onEdit(book)} className='text-green-500 hover:text-green-700 cursor-pointer' title='Edit'>
              <AiOutlineEdit className='text-xl' />
            </button>
            <button onClick={() => onDelete(book)} className='text-red-500 hover:text-red-700 cursor-pointer' title='Delete'>
              <MdDelete className='text-xl' />
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default BookTable;
