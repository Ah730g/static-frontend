import { useState } from 'react';
import { useUserContext } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import EstateCard from '../components/EstateCard';
import { rentalRequests, apartments, users } from '../mock';

function BookingRequests() {
  const { user } = useUserContext();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('received');

  // Mock data - received requests (requests for user's apartments)
  const receivedRequests = rentalRequests.filter(req => req.post?.user_id === user?.id).map(req => ({
    ...req,
    post: apartments.find(apt => apt.id === req.post?.id) || req.post,
    user: users.find(u => u.id === req.user?.id) || req.user
  }));

  // Mock data - my requests (requests made by current user)
  const myRequests = rentalRequests.filter(req => req.user?.id === user?.id).map(req => ({
    ...req,
    post: apartments.find(apt => apt.id === req.post?.id) || req.post
  }));

  const getStatusBadge = (status) => {
    const statusClasses = {
      pending: 'bg-yellow-200 text-yellow-800',
      approved: 'bg-green-200 text-green-800',
      awaiting_payment: 'bg-orange-200 text-orange-800',
      payment_received: 'bg-blue-200 text-blue-800',
      payment_confirmed: 'bg-purple-200 text-purple-800',
      contract_signing: 'bg-indigo-200 text-indigo-800',
      contract_signed: 'bg-teal-200 text-teal-800',
      rejected: 'bg-red-200 text-red-800',
      cancelled: 'bg-gray-200 text-gray-800',
    };

    return (
      <span className={`px-2 py-1 rounded-md text-xs font-semibold ${statusClasses[status] || 'bg-gray-200'}`}>
        {t(`booking.status.${status}`) || status}
      </span>
    );
  };

  if (!user) {
    return (
      <div className="px-5 mx-auto max-w-[1366px] py-8 text-center">
        <p className="text-gray-600">{t('booking.loginRequired') || 'Please login to view booking requests'}</p>
      </div>
    );
  }

  return (
    <div className="px-5 mx-auto max-w-[1366px] py-8 dark:bg-gray-900">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">
        {t('booking.bookingRequests') || 'Booking Requests'}
      </h1>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setActiveTab('received')}
          className={`px-4 py-2 font-semibold transition duration-300 ease ${
            activeTab === 'received'
              ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 border-b-2 border-yellow-300 dark:border-yellow-400'
              : 'text-[#888] dark:text-gray-400 hover:text-[#444] dark:hover:text-white'
          }`}
        >
          {t('booking.receivedRequests') || 'Received Requests'}
        </button>
        <button
          onClick={() => setActiveTab('my-requests')}
          className={`px-4 py-2 font-semibold transition duration-300 ease ${
            activeTab === 'my-requests'
              ? 'bg-yellow-300 dark:bg-yellow-400 text-[#444] dark:text-gray-900 border-b-2 border-yellow-300 dark:border-yellow-400'
              : 'text-[#888] dark:text-gray-400 hover:text-[#444] dark:hover:text-white'
          }`}
        >
          {t('booking.myRequests') || 'My Requests'}
        </button>
      </div>

      <div className="space-y-6">
        {activeTab === 'received' ? (
          receivedRequests.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400">{t('booking.noReceivedRequests') || 'No received requests'}</p>
            </div>
          ) : (
            receivedRequests.map((request) => (
              <div key={request.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#444] dark:text-white mb-2">
                      {t('booking.requestFrom') || 'Request from'}: {request.user?.name}
                    </h3>
                    <p className="text-sm text-[#888] dark:text-gray-400">
                      {new Date(request.requested_at).toLocaleDateString()}
                    </p>
                  </div>
                  {getStatusBadge(request.status)}
                </div>
                
                <EstateCard estate={request.post} showSaveButton={false} />
                
                {request.status === 'pending' && (
                  <div className="mt-4 flex gap-3">
                    <button
                      onClick={() => console.log('Approve:', request.id)}
                      className="bg-green-500 dark:bg-green-600 hover:bg-green-600 dark:hover:bg-green-700 text-white px-6 py-2 rounded-md transition"
                    >
                      {t('admin.approve') || 'Approve'}
                    </button>
                    <button
                      onClick={() => console.log('Reject:', request.id)}
                      className="bg-red-500 dark:bg-red-600 hover:bg-red-600 dark:hover:bg-red-700 text-white px-6 py-2 rounded-md transition"
                    >
                      {t('admin.reject') || 'Reject'}
                    </button>
                  </div>
                )}
              </div>
            ))
          )
        ) : (
          myRequests.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600">{t('booking.noMyRequests') || 'You have no booking requests'}</p>
            </div>
          ) : (
            myRequests.map((request) => (
              <div key={request.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#444] dark:text-white mb-2">
                      {request.post?.Title || 'Apartment'}
                    </h3>
                    <p className="text-sm text-[#888] dark:text-gray-400">
                      {new Date(request.requested_at).toLocaleDateString()}
                    </p>
                  </div>
                  {getStatusBadge(request.status)}
                </div>
                
                <EstateCard estate={request.post} showSaveButton={false} />
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
}

export default BookingRequests;
