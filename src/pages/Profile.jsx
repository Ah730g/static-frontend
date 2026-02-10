import React from 'react';
import { Link } from 'react-router-dom';
import { useUserContext } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';

function Profile() {
  const { user } = useUserContext();
  const { t, language } = useLanguage();

  return (
    <div className="px-5 mx-auto max-w-[1366px] max-md:max-w-[640px] max-lg:max-w-[768px] max-xl:max-w-[1280px] lg:flex lg:justify-between h-[calc(100vh-100px)] dark:bg-gray-900">
      <div className={`left lg:w-3/5 flex flex-col gap-12 lg:overflow-y-scroll mb-3 ${
        language === 'ar' ? 'lg:pl-10' : 'lg:pr-10'
      }`}>
        <div className="title flex justify-between">
          <h3 className="text-3xl font-light dark:text-white">{t('profile.userInformation')}</h3>
          <Link
            className="bg-yellow-300 px-4 py-2 hover:scale-105 transition duration-300 ease rounded-md"
            to="/user/profile/update"
          >
            {t('profile.updateProfile')}
          </Link>
        </div>

        <div className="info flex flex-col gap-5">
          <div className="flex gap-5 items-center font-semibold dark:text-gray-200">
            {t('profile.avatar')} :{' '}
            <img
              src={user.avatar || '/avatar.png'}
              alt=""
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>

          <div className="dark:text-gray-200">
            {t('profile.username')} : <b className="dark:text-white">{user.name}</b>
          </div>
          <span className="dark:text-gray-200">
            {t('profile.email')} : <b className="dark:text-white">{user.email}</b>
          </span>

          {user.reputation && (
            <div className="border border-gray-300 dark:border-gray-700 rounded-md p-4 bg-gray-50 dark:bg-gray-800">
              <h4 className="font-semibold dark:text-white mb-3">
                {t('rating.reputation') || 'Reputation'}
              </h4>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <span className="text-3xl">⭐</span>
                  <div>
                    <p className="text-2xl font-bold text-[#444] dark:text-white">
                      {user.reputation.average_rating.toFixed(1)}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {t('rating.averageRating') || 'Average Rating'}
                    </p>
                  </div>
                </div>
                <div className="h-12 w-px bg-gray-300 dark:bg-gray-600"></div>
                <div>
                  <p className="text-2xl font-bold text-[#444] dark:text-white">
                    {user.reputation.total_reviews}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {t('rating.totalReviews') || 'Total Reviews'}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="border border-gray-300 dark:border-gray-700 rounded-md p-4 bg-gray-50 dark:bg-gray-800">
            <div className="flex justify-between items-center mb-2">
              <h4 className="font-semibold dark:text-white">Identity Verification Status</h4>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                user.identity_status === 'approved'
                  ? 'bg-green-100 text-green-800'
                  : user.identity_status === 'pending'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {user.identity_status === 'approved'
                  ? '✓ Approved'
                  : user.identity_status === 'pending'
                  ? '⏳ Pending'
                  : 'Not Verified'}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              {user.identity_status === 'approved'
                ? 'Your identity has been verified. You can create posts.'
                : user.identity_status === 'pending'
                ? 'Your verification is under review. Please wait for admin approval.'
                : 'You need to verify your identity before creating posts.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
