import { useState } from 'react';
import { useUserContext } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import { contracts, apartments, users } from '../mock';

function Ratings() {
  const { user } = useUserContext();
  const { t } = useLanguage();
  const [selectedContract, setSelectedContract] = useState(null);

  // Mock eligible contracts for rating
  const eligibleContracts = contracts.map(contract => ({
    ...contract,
    post: apartments.find(apt => apt.id === contract.post?.id) || contract.post,
    other_party: users.find(u => u.id !== user?.id) || users[1],
    has_rated: contract.id === 1, // First contract is already rated
    user_review: contract.id === 1 ? {
      rating: 5,
      comment: 'Great experience! The apartment was clean and well-maintained.',
      status: 'visible'
    } : null
  }));

  if (!user) {
    return (
      <div className="px-5 mx-auto max-w-[1366px] py-8 text-center">
        <p className="text-gray-600 dark:text-gray-400">
          {t('rating.loginRequired') || 'Please login to view ratings'}
        </p>
      </div>
    );
  }

  return (
    <div className="px-5 mx-auto max-w-[1366px] py-8 dark:bg-gray-900">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">
        {t('rating.rateCompletedStays') || 'Rate Completed Stays'}
      </h1>

      {eligibleContracts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">
            {t('rating.noEligibleContracts') || 'No completed stays available for rating'}
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {eligibleContracts.map((contract) => (
            <div
              key={contract.id}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#444] dark:text-white mb-2">
                    {contract.post?.Title || 'Apartment'}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                    {contract.post?.Address || 'Address not specified'}
                  </p>
                  <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400 mt-2">
                    <span>
                      {t('rating.startDate') || 'Start'}: {new Date(contract.start_date).toLocaleDateString()}
                    </span>
                    <span>
                      {t('rating.endDate') || 'End'}: {new Date(contract.end_date).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                {contract.has_rated && (
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-md text-sm font-semibold">
                    {t('rating.rated') || 'Rated'}
                  </span>
                )}
              </div>

              {contract.other_party && (
                <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-md">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    {t('rating.rateUser') || 'Rate'}: {contract.other_party.name}
                  </p>
                  <div className="flex items-center gap-3">
                    {contract.other_party.avatar && (
                      <img
                        src={contract.other_party.avatar}
                        alt={contract.other_party.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    <div>
                      <p className="font-semibold text-[#444] dark:text-white">
                        {contract.other_party.name}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {contract.user_review && (
                <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-md">
                  <p className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-1">
                    {t('rating.yourRating') || 'Your Rating'}
                  </p>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-2xl">⭐</span>
                    <span className="font-semibold text-[#444] dark:text-white">
                      {contract.user_review.rating}/5
                    </span>
                  </div>
                  {contract.user_review.comment && (
                    <p className="text-sm text-[#444] dark:text-gray-300">
                      {contract.user_review.comment}
                    </p>
                  )}
                </div>
              )}

              <div className="flex gap-3">
                {!contract.has_rated ? (
                  <button
                    onClick={() => {
                      setSelectedContract(contract);
                      console.log('Rate contract:', contract.id);
                    }}
                    className="bg-yellow-300 dark:bg-yellow-500 hover:bg-yellow-400 dark:hover:bg-yellow-600 text-[#444] dark:text-gray-900 font-semibold px-6 py-2 rounded-md transition"
                  >
                    {t('rating.rateNow') || 'Rate Now'}
                  </button>
                ) : (
                  <button
                    onClick={() => console.log('View contract:', contract.id)}
                    className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-md transition"
                  >
                    {t('rating.viewReviews') || 'View Reviews'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Ratings;
