import { Outlet } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-white dark:bg-gray-900">
      <AdminSidebar />
      <div className="flex-1 p-5 dark:bg-gray-900">
        <Outlet />
      </div>
    </div>
  );
}

export default DashboardLayout;
