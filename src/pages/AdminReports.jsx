import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import StatCard from '../components/StatCard';
import { reportData } from '../mock/adminData';

function AdminReports() {
  const { t } = useLanguage();
  const [reportType, setReportType] = useState('daily');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [weekStart, setWeekStart] = useState(() => {
    const today = new Date();
    const day = today.getDay();
    const diff = today.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(today.setDate(diff));
    return monday.toISOString().split('T')[0];
  });
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());

  const currentReport = reportData[reportType] || reportData.daily;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount || 0);
  };

  return (
    <div className="px-5 mx-auto max-w-[1366px]">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">{t('admin.reportsLabel') || 'Reports'}</h1>
      
      <div className="mb-6 flex gap-4 flex-wrap">
        <button
          onClick={() => setReportType('daily')}
          className={`px-4 py-2 rounded-md ${reportType === 'daily' ? 'bg-yellow-300 dark:bg-yellow-400' : 'bg-gray-200 dark:bg-gray-700'} dark:text-white`}
        >
          {t('admin.reports.daily') || 'Daily'}
        </button>
        <button
          onClick={() => setReportType('weekly')}
          className={`px-4 py-2 rounded-md ${reportType === 'weekly' ? 'bg-yellow-300 dark:bg-yellow-400' : 'bg-gray-200 dark:bg-gray-700'} dark:text-white`}
        >
          {t('admin.reports.weekly') || 'Weekly'}
        </button>
        <button
          onClick={() => setReportType('monthly')}
          className={`px-4 py-2 rounded-md ${reportType === 'monthly' ? 'bg-yellow-300 dark:bg-yellow-400' : 'bg-gray-200 dark:bg-gray-700'} dark:text-white`}
        >
          {t('admin.reports.monthly') || 'Monthly'}
        </button>
        <button
          onClick={() => setReportType('yearly')}
          className={`px-4 py-2 rounded-md ${reportType === 'yearly' ? 'bg-yellow-300 dark:bg-yellow-400' : 'bg-gray-200 dark:bg-gray-700'} dark:text-white`}
        >
          {t('admin.reports.yearly') || 'Yearly'}
        </button>
      </div>

      <div className="mb-6">
        {reportType === 'daily' && (
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-2 border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-md outline-none"
          />
        )}
        {reportType === 'weekly' && (
          <input
            type="date"
            value={weekStart}
            onChange={(e) => setWeekStart(e.target.value)}
            className="px-4 py-2 border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-md outline-none"
          />
        )}
        {reportType === 'monthly' && (
          <div className="flex gap-2">
            <select
              value={month}
              onChange={(e) => setMonth(parseInt(e.target.value))}
              className="px-4 py-2 border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-md outline-none"
            >
              {[1,2,3,4,5,6,7,8,9,10,11,12].map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
              className="px-4 py-2 border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-md outline-none w-24"
            />
          </div>
        )}
        {reportType === 'yearly' && (
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(parseInt(e.target.value))}
            className="px-4 py-2 border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-md outline-none w-24"
          />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <StatCard
          title={t('admin.reports.newUsers') || 'New Users'}
          value={currentReport.new_users || 0}
          icon="👥"
        />
        <StatCard
          title={t('admin.reports.newApartments') || 'New Apartments'}
          value={currentReport.new_apartments || 0}
          icon="🏠"
        />
        <StatCard
          title={t('admin.reports.newBookingRequests') || 'New Booking Requests'}
          value={currentReport.new_booking_requests || 0}
          icon="📝"
        />
        <StatCard
          title={t('admin.reports.totalRevenue') || 'Total Revenue'}
          value={formatCurrency(currentReport.total_revenue || 0)}
          icon="💰"
        />
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg">
        <h2 className="text-xl font-bold dark:text-white mb-4">{t('admin.reports.charts') || 'Statistics'}</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t('admin.reports.signedContracts') || 'Signed Contracts'}</p>
            <p className="text-2xl font-bold dark:text-white">{currentReport.signed_contracts || 0}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t('admin.reports.paymentsReceived') || 'Payments Received'}</p>
            <p className="text-2xl font-bold dark:text-white">{formatCurrency(currentReport.payments_received || 0)}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{t('admin.reports.newSupportTickets') || 'New Support Tickets'}</p>
            <p className="text-2xl font-bold dark:text-white">{currentReport.new_support_tickets || 0}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminReports;
