import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

function Dashboard() {
  const { t } = useLanguage();

  return (
    <div className="px-5 mx-auto max-w-[1366px] dark:bg-gray-900 min-h-[calc(100vh-100px)]">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">{t('admin.dashboard') || 'Dashboard'}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-2">Total Apartments</h3>
          <p className="text-3xl font-bold dark:text-white">342</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-2">Active Bookings</h3>
          <p className="text-3xl font-bold dark:text-white">89</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-2">Total Users</h3>
          <p className="text-3xl font-bold dark:text-white">1,250</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm mb-2">Revenue</h3>
          <p className="text-3xl font-bold dark:text-white">$125K</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
