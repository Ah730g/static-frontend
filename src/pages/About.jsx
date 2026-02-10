import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useUserContext } from '../contexts/UserContext';
import EstateCard from '../components/EstateCard';
import { apartments } from '../mock';

function About() {
  const { t, language } = useLanguage();
  const { user } = useUserContext();
  const [activeTab, setActiveTab] = useState('my-apartments');

  // Mock "My Apartments" – apartments owned by current user
  const myApartments = apartments.filter((apt) => apt.user_id === user?.id);

  // Mock "Saved Apartments" – just pick a couple of other apartments as saved
  const savedApartments = apartments
    .filter((apt) => apt.user_id !== user?.id)
    .slice(0, 2);

  return (
    <div
      className={`px-5 mx-auto max-w-[1366px] max-md:max-w-[640px] max-lg:max-w-[768px] max-xl:max-w-[1280px] dark:bg-gray-900 min-h-[calc(100vh-100px)] py-8 ${
        language === 'ar' ? 'lg:pl-10' : 'lg:pr-10'
      }`}
    >
      <div className="py-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#444] dark:text-white">
            {t('apartments.management') || 'Apartments'}
          </h1>

          {user && (
            <Link
              to="/post/add"
              className="bg-yellow-300 hover:bg-yellow-400 text-[#444] font-semibold py-3 px-6 rounded-md transition duration-300 ease"
            >
              {t('apartments.addApartment') || 'Add Apartment'}
            </Link>
          )}
        </div>

        {!user ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {t('apartments.loginRequired') ||
                'Please log in to manage your apartments'}
            </p>
            <Link
              to="/login"
              className="bg-yellow-300 hover:bg-yellow-400 text-[#444] font-semibold py-3 px-6 rounded-md transition duration-300 ease inline-block"
            >
              {t('navbar.login') || 'Log in'}
            </Link>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setActiveTab('my-apartments')}
                className={`px-4 py-2 font-semibold transition duration-300 ease ${
                  activeTab === 'my-apartments'
                    ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 border-b-2 border-yellow-300 dark:border-yellow-400'
                    : 'text-[#888] dark:text-gray-400 hover:text-[#444] dark:hover:text-white'
                }`}
              >
                {t('apartments.myApartments') || 'My Apartments'}
              </button>
              <button
                onClick={() => setActiveTab('saved-apartments')}
                className={`px-4 py-2 font-semibold transition duration-300 ease ${
                  activeTab === 'saved-apartments'
                    ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 border-b-2 border-yellow-300 dark:border-yellow-400'
                    : 'text-[#888] dark:text-gray-400 hover:text-[#444] dark:hover:text-white'
                }`}
              >
                {t('apartments.savedApartments') || 'Saved Apartments'}
              </button>
            </div>

            {activeTab === 'my-apartments' ? (
              myApartments.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-600 dark:text-gray-300 mb-4">
                    {t('apartments.noApartments') ||
                      'You have no apartments yet'}
                  </p>
                  <Link
                    to="/post/add"
                    className="bg-yellow-300 hover:bg-yellow-400 text-[#444] font-semibold py-3 px-6 rounded-md transition duration-300 ease inline-block"
                  >
                    {t('apartments.addFirstApartment') ||
                      'Add Your First Apartment'}
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myApartments.map((post) => (
                    <div key={post.id} className="relative">
                      <EstateCard estate={post} showSaveButton={false} />
                      <div className="mt-2 flex gap-2">
                        <Link
                          to={`/post/add?edit=${post.id}`}
                          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-center py-2 px-4 rounded-md transition text-sm"
                        >
                          {t('apartments.edit') || 'Edit'}
                        </Link>
                        <button
                          onClick={() =>
                            console.log('Delete apartment', post.id)
                          }
                          className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md transition text-sm"
                        >
                          {t('admin.delete') || 'Delete'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : savedApartments.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {t('apartments.noSavedApartments') ||
                    'You have no saved apartments yet'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedApartments.map((post) => (
                  <div key={post.id} className="relative">
                    <EstateCard estate={post} showSaveButton={true} />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default About;

