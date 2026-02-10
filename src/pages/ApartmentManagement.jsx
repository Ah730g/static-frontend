import { useState } from "react";
import AdminTable from "../components/AdminTable";
import { useLanguage } from "../contexts/LanguageContext";
import { apartments } from "../mock/apartments";

function ApartmentManagement() {
  const { t, translateStatus } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredApartments = apartments.filter(apt => 
    !searchTerm || 
    apt.Title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    apt.Address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      key: "Title",
      label: t("admin.title") || "Title",
    },
    {
      key: "owner",
      label: t("admin.owner") || "Owner",
      render: (value, row) => {
        const ownerId = row.user_id;
        const owners = {
          2: "Fatima Hassan",
          3: "Mohammed Saleh",
          4: "Sara Ahmed"
        };
        return owners[ownerId] || "Unknown";
      },
    },
    {
      key: "Address",
      label: t("admin.address") || "Address",
    },
    {
      key: "Price",
      label: t("admin.price") || "Price",
      render: (value) => `$${value}`,
    },
    {
      key: "status",
      label: t("admin.status") || "Status",
      render: (value, row) => {
        const status = row.status || 'active';
        const statusColors = {
          active: 'bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200',
          blocked: 'bg-red-200 dark:bg-red-900 text-red-800 dark:text-red-200',
          rented: 'bg-yellow-200 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
        };
        return (
          <span className={`px-2 py-1 rounded-md text-sm ${statusColors[status] || 'bg-gray-200'}`}>
            {translateStatus ? translateStatus(status) : status}
          </span>
        );
      },
    },
  ];

  const actions = (post) => [
    {
      label: t("admin.edit") || "Edit",
      onClick: () => {
        console.log('Edit post:', post.id);
      },
    },
    {
      label: post.status === 'blocked' ? t("admin.unblock") || "Unblock" : t("admin.block") || "Block",
      onClick: () => {
        console.log('Toggle block post:', post.id);
      },
      variant: post.status === 'blocked' ? 'success' : 'danger',
    },
    {
      label: t("admin.delete") || "Delete",
      onClick: () => {
        console.log('Delete post:', post.id);
      },
      variant: 'danger',
    },
  ];

  return (
    <div className="px-5 mx-auto max-w-[1366px]">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">{t('admin.apartmentManagement') || 'Apartment Management'}</h1>
      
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
        data={filteredApartments}
        actions={actions}
        loading={false}
      />
    </div>
  );
}

export default ApartmentManagement;
