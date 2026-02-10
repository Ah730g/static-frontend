import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { identityVerifications } from '../mock/adminData';

function IdentityVerificationReview() {
  const { t, language } = useLanguage();
  const [filter, setFilter] = useState('all');
  const [selectedVerification, setSelectedVerification] = useState(null);

  const filteredVerifications = identityVerifications.filter(verification => {
    if (filter === 'all') return true;
    return verification.status === filter;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200';
      case 'pending':
        return 'bg-yellow-200 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'rejected':
        return 'bg-red-200 dark:bg-red-900 text-red-800 dark:text-red-200';
      default:
        return 'bg-gray-200';
    }
  };

  return (
    <div className="px-5 mx-auto max-w-[1366px]">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">{t('admin.identityVerifications') || 'Identity Verifications'}</h1>
      
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-md ${filter === 'all' ? 'bg-yellow-300 dark:bg-yellow-400' : 'bg-gray-200 dark:bg-gray-700'} dark:text-white`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-md ${filter === 'pending' ? 'bg-yellow-300 dark:bg-yellow-400' : 'bg-gray-200 dark:bg-gray-700'} dark:text-white`}
        >
          Pending
        </button>
        <button
          onClick={() => setFilter('approved')}
          className={`px-4 py-2 rounded-md ${filter === 'approved' ? 'bg-yellow-300 dark:bg-yellow-400' : 'bg-gray-200 dark:bg-gray-700'} dark:text-white`}
        >
          Approved
        </button>
        <button
          onClick={() => setFilter('rejected')}
          className={`px-4 py-2 rounded-md ${filter === 'rejected' ? 'bg-yellow-300 dark:bg-yellow-400' : 'bg-gray-200 dark:bg-gray-700'} dark:text-white`}
        >
          Rejected
        </button>
      </div>

      <div className="space-y-4">
        {filteredVerifications.map((verification) => (
          <div
            key={verification.id}
            className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold dark:text-white">{verification.user.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{verification.user.email}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  Document: {verification.document_type === 'id_card' ? 'ID Card' : 'Passport'}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Number: {verification.document_number}
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(verification.status)}`}>
                  {verification.status}
                </span>
                {verification.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        console.log('Approve verification:', verification.id);
                      }}
                      className="px-3 py-1 bg-green-500 text-white rounded-md text-sm hover:bg-green-600"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => {
                        setSelectedVerification(verification);
                      }}
                      className="px-3 py-1 bg-red-500 text-white rounded-md text-sm hover:bg-red-600"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default IdentityVerificationReview;
