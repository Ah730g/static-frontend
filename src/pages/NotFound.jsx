import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)] dark:bg-gray-900">
      <h1 className="text-6xl font-bold dark:text-white mb-4">404</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">Page not found</p>
      <Link to="/" className="bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 px-6 py-3 rounded-md hover:scale-105 transition">
        Go Home
      </Link>
    </div>
  );
}

export default NotFound;
