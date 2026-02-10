import { useState } from "react";
import AdminTable from "../components/AdminTable";
import { useLanguage } from "../contexts/LanguageContext";
import { users } from "../mock/users";

function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const { t } = useLanguage();

  const filteredUsers = users.filter(user => 
    !searchTerm || 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      key: "name",
      label: t("admin.name") || "Name",
    },
    {
      key: "email",
      label: t("admin.email") || "Email",
    },
    {
      key: "role",
      label: t("admin.role") || "Role",
      render: (value) => (
        <span className="px-2 py-1 rounded-md text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
          {value === 'admin' ? t('admin.roles.admin') || 'Admin' : t('admin.roles.user') || 'User'}
        </span>
      ),
    },
    {
      key: "status",
      label: t("admin.status") || "Status",
      render: (value, row) => {
        const status = row.status || 'active';
        return (
          <span className={`px-2 py-1 rounded-md text-sm ${
            status === 'active' 
              ? 'bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200'
              : 'bg-red-200 dark:bg-red-900 text-red-800 dark:text-red-200'
          }`}>
            {status === 'active' ? t('admin.statuses.active') || 'Active' : t('admin.statuses.disabled') || 'Disabled'}
          </span>
        );
      },
    },
  ];

  const actions = (user) => [
    {
      label: user.status === 'active' ? t("admin.disable") || "Disable" : t("admin.enable") || "Enable",
      onClick: () => {
        // UI only - no actual action
        console.log('Toggle user status:', user.id);
      },
      variant: user.status === 'active' ? 'danger' : 'success',
    },
    {
      label: t("admin.delete") || "Delete",
      onClick: () => {
        // UI only - no actual action
        console.log('Delete user:', user.id);
      },
      variant: 'danger',
    },
  ];

  return (
    <div className="px-5 mx-auto max-w-[1366px]">
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">{t('admin.userManagement') || 'User Management'}</h1>
      
      <div className="mb-4">
        <input
          type="text"
          placeholder={t('admin.searchUsers') || 'Search by name, email...'}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md px-4 py-2 border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-md outline-none"
        />
      </div>

      <AdminTable
        columns={columns}
        data={filteredUsers}
        actions={actions}
        loading={false}
      />
    </div>
  );
}

export default UserManagement;
