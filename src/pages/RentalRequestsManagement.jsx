import { useState } from 'react';
import AdminTable from '../components/AdminTable';
import { useLanguage } from '../contexts/LanguageContext';
import { rentalRequests } from '../mock/adminData';

function RentalRequestsManagement() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRequests = rentalRequests.filter(req => 
    !searchTerm || 
    req.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    req.post?.Title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      key: 'user',
      label: t('admin.tenant') || 'Tenant',
      render: (value, row) => row.user ? row.user.name : 'N/A',
    },
    {
      key: 'post',
      label: t('admin.apartment') || 'Apartment',
      render: (value, row) => row.post ? row.post.Title : 'N/A',
    },
    {
      key: 'requested_at',
      label: t('admin.requestDate') || 'Request Date',
      render: (value) => value ? new Date(value).toLocaleDateString() : 'N/A',
    },
    {
      key: 'status',
      label: t('admin.status') || 'Status',
      render: (value) => {
        const statusColors = {
          pending: 'bg-yellow-200 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
          approved: 'bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200',
          rejected: 'bg-red-200 dark:bg-red-900 text-red-800 dark:text-red-200',
        };
        return (
          <span className={`px-2 py-1 rounded-md text-sm ${statusColors[value] || 'bg-gray-200'}`}>
            {value || 'N/A'}
          </span>
        );
      },
    },
  ];

  const actions = (request) => [
    {
      label: request.status === 'pending' ? t('admin.approve') || 'Approve' : t('admin.reject') || 'Reject',
      onClick: () => {
        console.log('Update request status:', request.id);
      },
      variant: request.status === 'pending' ? 'success' : 'danger',
    },
    {
      label: t('admin.delete') || 'Delete',
      onClick: () => {
        console.log('Delete request:', request.id);
      },
      variant: 'danger',
    },
  ];

  return (
    <div className="px-5 mx-auto max-w-[1366px]">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">{t('admin.rentalRequests') || 'Rental Requests'}</h1>
      
      <div className="mb-4">
        <input
          type="text"
          placeholder={t('admin.search') || 'Search...'}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-md outline-none"
        />
      </div>

      <AdminTable
        columns={columns}
        data={filteredRequests}
        actions={actions}
        loading={false}
      />
    </div>
  );
}

export default RentalRequestsManagement;
