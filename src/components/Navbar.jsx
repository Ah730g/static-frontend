import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useUserContext } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useDarkMode } from '../contexts/DarkModeContext';
import { notifications } from '../mock/notifications';

function Navbar() {
  const [sidebar, setSidebar] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, isAdmin } = useUserContext();
  const { language, setLanguage, t } = useLanguage();
  const { darkMode, toggleDarkMode } = useDarkMode();
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (user) {
      // Calculate unread count from mock notifications
      const unread = notifications.filter(n => !n.read).length;
      setUnreadCount(unread);
    } else {
      setUnreadCount(0);
    }
  }, [user]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    // In static version, just navigate to home
    navigate('/');
    setProfileDropdown(false);
  };

  return (
    <div className="px-5 mx-auto max-w-[1366px] max-md:max-w-[640px] max-lg:max-w-[768px] max-xl:max-w-[1280px] dark:bg-gray-900">
      <nav className="flex justify-between items-center h-[100px] relative dark:bg-gray-900">
        <div className="left flex-1 flex items-center gap-12 max-md:gap-10">
          <Link
            className="logo flex items-center font-bold text-xl max-lg:text-lg gap-2.5 hover:scale-105 transition duration-300 ease dark:text-white"
            to="/"
          >
            <img src="/logo.png" alt="" className="w-7" onError={(e) => { e.target.src = '/logo.png'; }} />
            <span className="max-lg:hidden max-md:block">
              {t('navbar.siteName')}
            </span>
          </Link>
          {user && (
            <Link
              className={`hover:scale-105 transition duration-300 ease rounded-md max-md:hidden dark:text-gray-200 ${
                location.pathname === '/'
                  ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 px-3 py-1 font-bold rounded-md'
                  : ''
              }`}
              to="/"
            >
              {t('navbar.home')}
            </Link>
          )}
          {!user && (
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="bg-yellow-300 dark:bg-yellow-400 hover:scale-105 px-4 py-2 rounded-md font-bold transition duration-300 ease text-[#444] dark:text-gray-900 flex items-center gap-2"
            >
              <span>🌐</span>
              <span>{language === 'en' ? 'عربي' : 'English'}</span>
            </button>
          )}
          {user && (
            <Link
              className={`hover:scale-105 transition duration-300 ease rounded-md max-md:hidden dark:text-gray-200 ${
                location.pathname === '/about'
                  ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 px-3 py-1 font-bold rounded-md'
                  : ''
              }`}
              to="/about"
            >
              {t('navbar.about')}
            </Link>
          )}
          {user && (
            <Link
              to="/booking-requests"
              className={`hover:scale-105 transition duration-300 ease rounded-md max-md:hidden dark:text-gray-200 ${
                location.pathname === '/booking-requests' || location.pathname.startsWith('/contracts/')
                  ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 px-3 py-1 font-bold rounded-md'
                  : ''
              }`}
            >
              {t('navbar.bookingRequests') || 'Booking Requests'}
            </Link>
          )}
          {user && (
            <Link
              to="/ratings"
              className={`hover:scale-105 transition duration-300 ease rounded-md max-md:hidden dark:text-gray-200 ${
                location.pathname === '/ratings'
                  ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 px-3 py-1 font-bold rounded-md'
                  : ''
              }`}
            >
              {t('navbar.ratings') || 'Ratings'}
            </Link>
          )}
          {user && (
            <Link
              to="/support/tickets"
              className={`hover:scale-105 transition duration-300 ease rounded-md max-md:hidden dark:text-gray-200 ${
                location.pathname.startsWith('/support')
                  ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 px-3 py-1 font-bold rounded-md'
                  : ''
              }`}
            >
              {t('support.tickets') || 'Support'}
            </Link>
          )}
          {user && isAdmin() && (
            <Link
              to="/admin/dashboard"
              className={`px-4 py-2 hover:scale-105 transition duration-300 ease rounded-md max-md:hidden font-bold ${
                location.pathname.startsWith('/admin')
                  ? 'bg-yellow-400 dark:bg-yellow-500 text-[#444] dark:text-gray-900'
                  : 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900'
              }`}
            >
              Admin
            </Link>
          )}
        </div>
        <div className={`right md:w-2/5 flex items-center md:justify-end lg:bg-[#fcf5f3] dark:lg:bg-gray-800 h-full relative ${user ? '' : 'gap-12'}`}>
          {user ? (
            <div className="flex items-center gap-2">
              {/* Notifications Button */}
              <Link
                to="/notifications"
                className={`hover:scale-105 transition duration-300 ease rounded-md max-md:hidden relative dark:text-gray-200 p-2 ${
                  location.pathname === '/notifications'
                    ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <span className="text-2xl">🔔</span>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>

              {/* Profile Dropdown */}
              <div className="relative z-[9999]" ref={dropdownRef}>
                <button
                  onClick={() => setProfileDropdown(!profileDropdown)}
                  className="flex items-center gap-2 hover:scale-105 transition duration-300 ease rounded-md p-1 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <img
                    src={user?.avatar || '/avatar.png'}
                    alt=""
                    className="w-10 h-10 rounded-full object-cover border-2 border-yellow-300 dark:border-yellow-400"
                  />
                  {user?.name && (
                    <span className="font-bold max-md:hidden dark:text-white text-sm">
                      {user.name}
                    </span>
                  )}
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 dark:text-gray-200 ${profileDropdown ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {profileDropdown && (
                  <div className={`absolute top-full mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-[10000] overflow-hidden ${language === 'ar' ? 'left-0' : 'right-0'}`}>
                    <div className="py-1">
                      <Link
                        to="/user/profile"
                        onClick={() => setProfileDropdown(false)}
                        className={`block px-4 py-2 text-sm text-[#444] dark:text-gray-200 hover:bg-yellow-300 dark:hover:bg-yellow-600 transition duration-300 ease ${language === 'ar' ? 'text-right' : 'text-left'}`}
                      >
                        {t('navbar.profile')}
                      </Link>
                      <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                      <button
                        onClick={() => setSettingsOpen(!settingsOpen)}
                        className={`block w-full px-4 py-2 text-sm text-[#444] dark:text-gray-200 hover:bg-yellow-300 dark:hover:bg-yellow-600 transition duration-300 ease ${language === 'ar' ? 'text-right' : 'text-left'}`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{t('navbar.settings') || 'Settings'}</span>
                          <svg className={`w-4 h-4 transition-transform duration-300 ${settingsOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </button>
                      {settingsOpen && (
                        <div className="bg-gray-50 dark:bg-gray-900/50 pl-4 border-l-2 border-yellow-300 dark:border-yellow-400">
                          <button
                            onClick={toggleDarkMode}
                            className={`block w-full px-4 py-2 text-sm text-[#444] dark:text-gray-200 hover:bg-yellow-300 dark:hover:bg-yellow-600 transition duration-300 ease ${language === 'ar' ? 'text-right' : 'text-left'}`}
                          >
                            <div className="flex items-center justify-between">
                              <span>{t('navbar.darkMode') || 'Dark Mode'}</span>
                              <span className="text-lg">{darkMode ? '☀️' : '🌙'}</span>
                            </div>
                          </button>
                          <button
                            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                            className={`block w-full px-4 py-2 text-sm text-[#444] dark:text-gray-200 hover:bg-yellow-300 dark:hover:bg-yellow-600 transition duration-300 ease ${language === 'ar' ? 'text-right' : 'text-left'}`}
                          >
                            <div className="flex items-center justify-between">
                              <span>{t('navbar.language') || 'Language'}</span>
                              <span className="font-semibold">{language === 'en' ? 'عربي' : 'English'}</span>
                            </div>
                          </button>
                        </div>
                      )}
                      <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className={`block w-full px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900 transition duration-300 ease ${language === 'ar' ? 'text-right' : 'text-left'}`}
                      >
                        {t('navbar.logout')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <>
              <Link
                className={`hover:scale-105 transition duration-300 ease rounded-md max-md:hidden dark:text-gray-200 ${
                  location.pathname === '/login'
                    ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 px-3 py-1 font-bold rounded-md'
                    : ''
                }`}
                to="/login"
              >
                {t('navbar.login')}
              </Link>
              <Link
                className={`px-4 py-2 hover:scale-105 transition duration-300 ease rounded-md max-md:hidden font-bold dark:text-gray-200 ${
                  location.pathname === '/register'
                    ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900'
                    : ''
                } ${language === 'ar' ? 'ml-2' : 'mr-2'}`}
                to="/register"
              >
                {t('navbar.signup')}
              </Link>
            </>
          )}
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
