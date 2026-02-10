import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

function MainLayout() {
  return (
    <div className="relative min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      <Outlet />
    </div>
  );
}

export default MainLayout;
