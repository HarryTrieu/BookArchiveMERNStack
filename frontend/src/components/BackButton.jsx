import React from 'react'
import { useNavigate } from 'react-router-dom'
import { BsArrowLeft } from 'react-icons/bs'

const BackButton = ({ className = '' }) => {
  const navigate = useNavigate();
  const handleBack = () => {
    const prevHref = window.location.href;
    navigate(-1);
    setTimeout(() => {
      if (window.location.href === prevHref) {
        navigate('/');
      }
    }, 300);
  };
  return (
    <button
      onClick={handleBack}
      className={`flex items-center text-blue-500 hover:underline mb-4 cursor-pointer ${className}`}
      type="button"
    >
      <BsArrowLeft className='text-2xl mr-2' />
    </button>
  );
};

export default BackButton