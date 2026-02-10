import { useState, useEffect } from 'react';
import StatCard from '../components/StatCard';
import { useLanguage } from '../contexts/LanguageContext';
import { statistics } from '../mock';

function AdminDashboard() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);

  // Simulate loading state
  useEffect(() => {
    setLoading(true);
    setTimeout(() => setLoading(false), 500);
  }, []);

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-300 mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="px-5 mx-auto max-w-[1366px]">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">{t('admin.dashboard')}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          title={t('admin.totalUsers')}
          value={statistics.total_users || 0}
          icon="👥"
        />
        <StatCard
          title={t('admin.totalApartments')}
          value={statistics.total_apartments || 0}
          icon="🏠"
        />
        <StatCard
          title={t('admin.totalRentalRequests')}
          value={statistics.total_rental_requests || 0}
          icon="📝"
        />
        <StatCard
          title={t('admin.activeContracts')}
          value={statistics.active_contracts || 0}
          icon="📄"
        />
      </div>
    </div>
  );
}

export default AdminDashboard;
