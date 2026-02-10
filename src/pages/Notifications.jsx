import { useState } from 'react';
import { useUserContext } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { notifications } from '../mock/notifications';

function Notifications() {
  const { user } = useUserContext();
  const { t } = useLanguage();
  const [notificationsList, setNotificationsList] = useState(notifications);

  const handleMarkAsRead = (id) => {
    setNotificationsList(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const handleMarkAllAsRead = () => {
    setNotificationsList(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id) => {
    setNotificationsList(prev => prev.filter(n => n.id !== id));
  };

  const handleDeleteAllNotifications = () => {
    if (window.confirm(t('notifications.confirmDeleteAll') || 'Are you sure you want to delete all notifications?')) {
      setNotificationsList([]);
    }
  };

  const getNotificationLink = (notification) => {
    const data = notification.data || {};
    
    switch (notification.type) {
      case 'booking_request':
      case 'booking_approved':
      case 'booking_rejected':
        return '/booking-requests';
      case 'payment_received':
      case 'payment_confirmed':
        return data.contract_id ? `/contracts/${data.contract_id}` : '/contracts';
      case 'contract_signed':
      case 'contract_partially_signed':
        return data.contract_id ? `/contracts/${data.contract_id}` : '/contracts';
      default:
        return '#';
    }
  };

  if (!user) {
    return (
      <div className="px-5 mx-auto max-w-[1366px] py-8 text-center">
        <p className="text-gray-600">{t('notifications.loginRequired') || 'Please login to view notifications'}</p>
      </div>
    );
  }

  const unreadCount = notificationsList.filter(n => !n.read).length;

  return (
    <div className="px-5 mx-auto max-w-[1366px] py-8 dark:bg-gray-900">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-[#444] dark:text-white">
          {t('notifications.notifications') || 'Notifications'}
        </h1>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="bg-yellow-300 dark:bg-yellow-400 hover:bg-yellow-400 dark:hover:bg-yellow-500 text-[#444] dark:text-gray-900 font-semibold px-4 py-2 rounded-md transition"
            >
              {t('notifications.markAllAsRead') || 'Mark All as Read'}
            </button>
          )}
          {notificationsList.length > 0 && (
            <button
              onClick={handleDeleteAllNotifications}
              className="bg-red-500 dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-md transition"
            >
              {t('notifications.deleteAll') || 'Delete All'}
            </button>
          )}
        </div>
      </div>

      {notificationsList.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">{t('notifications.noNotifications') || 'No notifications'}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notificationsList.map((notification) => (
            <div
              key={notification.id}
              className={`block bg-white dark:bg-gray-800 border rounded-md p-4 transition hover:shadow-md ${
                notification.read 
                  ? 'border-gray-200 dark:border-gray-700' 
                  : 'border-yellow-300 dark:border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
              }`}
            >
              <Link
                to={getNotificationLink(notification)}
                onClick={() => !notification.read && handleMarkAsRead(notification.id)}
                className="block"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#444] dark:text-white mb-1">
                      {notification.title}
                    </h3>
                    <p className="text-sm text-[#888] dark:text-gray-300">
                      {notification.message}
                    </p>
                    <p className="text-xs text-[#888] dark:text-gray-400 mt-2">
                      {new Date(notification.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {!notification.read && (
                      <span className="w-3 h-3 bg-yellow-300 dark:bg-yellow-500 rounded-full"></span>
                    )}
                  </div>
                </div>
              </Link>
              <div className="flex justify-end mt-2">
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    handleDeleteNotification(notification.id);
                  }}
                  className="text-red-500 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 p-1 rounded transition text-sm font-semibold"
                >
                  {t('notifications.delete') || 'Delete'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notifications;
