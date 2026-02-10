import React from 'react';
import { Link } from 'react-router-dom';

function EstateCard({ estate }) {
  const firstImage = estate.images?.[0]?.Image_URL || '/placeholder-image.png';
  const postUrl = estate?.id ? `/${estate.id}` : '#';

  return (
    <Link 
      to={postUrl}
      className="flex gap-5 items-center justify-start cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 p-3 rounded-lg transition-all duration-200 -m-3 block"
    >
      <div className="image w-2/5 h-48 md:h-48 max-md:h-32 flex-shrink-0">
        <img
          src={firstImage}
          alt={estate?.Title || 'Apartment'}
          className="rounded-md w-full h-full object-cover bg-gray-200"
        />
      </div>
      <div className="content flex justify-between flex-col gap-2 flex-1 h-full">
        <h3 className="font-semibold text-lg text-[#444] dark:text-white transition duration-400 hover:text-black dark:hover:text-gray-300">
          {estate?.Title || 'Untitled'}
        </h3>
        <p className="font-light flex items-center gap-1 text-sm text-[#888] dark:text-gray-400">
          <img src="/pin.png" alt="" className="w-4" onError={(e) => { e.target.style.display = 'none'; }} />
          {estate?.Address || 'Address not specified'}
        </p>
        <p className="bg-yellow-200 dark:bg-yellow-600 w-fit p-1 text-xl rounded-md dark:text-white">
          ${estate?.Price || 0}
        </p>
        <div className="flex justify-between gap-2">
          <div className="flex gap-4 text-sm">
            <span className="flex gap-1 bg-gray-200 dark:bg-gray-700 p-1 items-center rounded-md dark:text-gray-200">
              <img src="/bed.png" alt="" className="w-4" onError={(e) => { e.target.style.display = 'none'; }} />
              {estate?.Bedrooms || 0} bedroom
            </span>
            <span className="flex gap-1 bg-gray-200 dark:bg-gray-700 p-1 items-center rounded-md dark:text-gray-200">
              <img src="/bath.png" alt="" className="w-4" onError={(e) => { e.target.style.display = 'none'; }} />
              {estate?.Bathrooms || 0} bathroom
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default EstateCard;
