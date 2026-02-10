import { useState } from 'react';
import AdminTable from '../components/AdminTable';
import { useLanguage } from '../contexts/LanguageContext';
import { contracts } from '../mock/adminData';

function ContractManagement() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredContracts = contracts.filter(contract => 
    !searchTerm || 
    contract.user?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contract.post?.Title.toLowerCase().includes(searchTerm.toLowerCase())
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
      key: 'start_date',
      label: t('admin.startDate') || 'Start Date',
      render: (value) => value ? new Date(value).toLocaleDateString() : 'N/A',
    },
    {
      key: 'end_date',
      label: t('admin.endDate') || 'End Date',
      render: (value) => value ? new Date(value).toLocaleDateString() : 'N/A',
    },
    {
      key: 'status',
      label: t('admin.status') || 'Status',
      render: (value) => {
        const statusColors = {
          active: 'bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200',
          expired: 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200',
          cancelled: 'bg-red-200 dark:bg-red-900 text-red-800 dark:text-red-200',
        };
        return (
          <span className={`px-2 py-1 rounded-md text-sm ${statusColors[value] || 'bg-gray-200'}`}>
            {value || 'N/A'}
          </span>
        );
      },
    },
  ];

  const actions = (contract) => [
    {
      label: t('admin.viewDetails') || 'View Details',
      onClick: () => {
        console.log('View contract:', contract.id);
      },
    },
    {
      label: contract.status === 'active' ? t('admin.cancel') || 'Cancel' : t('admin.delete') || 'Delete',
      onClick: () => {
        console.log('Cancel/Delete contract:', contract.id);
      },
      variant: 'danger',
    },
  ];

  return (
    <div className="px-5 mx-auto max-w-[1366px]">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">{t('admin.contracts') || 'Contract Management'}</h1>
      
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
        data={filteredContracts}
        actions={actions}
        loading={false}
      />
    </div>
  );
}

export default ContractManagement;
