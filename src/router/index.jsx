import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import GuestLayout from '../layouts/GuestLayout';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import ListPage from '../pages/ListPage';
import EstateInfo from '../pages/EstateInfo';
import About from '../pages/About';
import BookingRequests from '../pages/BookingRequests';
import Ratings from '../pages/Ratings';
import Notifications from '../pages/Notifications';
import SupportTickets from '../pages/SupportTickets';
import AddPost from '../pages/AddPost';
import IdentityVerification from '../pages/IdentityVerification';
import ContractSigning from '../pages/ContractSigning';
import Payment from '../pages/Payment';
import AdminDashboard from '../pages/AdminDashboard';
import UserManagement from '../pages/UserManagement';
import ApartmentManagement from '../pages/ApartmentManagement';
import RentalRequestsManagement from '../pages/RentalRequestsManagement';
import ContractManagement from '../pages/ContractManagement';
import ReviewsManagement from '../pages/ReviewsManagement';
import IdentityVerificationReview from '../pages/IdentityVerificationReview';
import AdminSupportTickets from '../pages/AdminSupportTickets';
import AdminReports from '../pages/AdminReports';
import NotFound from '../pages/NotFound';

const route = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <GuestLayout />,
        children: [
          {
            path: '/',
            element: <Home />,
          },
          {
            path: '/login',
            element: <Login />,
          },
          {
            path: '/register',
            element: <Register />,
          },
        ],
      },
      {
        path: '/about',
        element: <About />,
      },
      {
        path: '/list',
        element: <ListPage />,
      },
      {
        path: '/:id',
        element: <EstateInfo />,
      },
          {
            path: '/user/profile',
            element: <Profile />,
          },
          {
            path: '/dashboard',
            element: <Dashboard />,
          },
          {
            path: '/booking-requests',
            element: <BookingRequests />,
          },
          {
            path: '/ratings',
            element: <Ratings />,
          },
          {
            path: '/notifications',
            element: <Notifications />,
          },
          {
            path: '/support/tickets',
            element: <SupportTickets />,
          },
          {
            path: '/post/add',
            element: <AddPost />,
          },
          {
            path: '/identity-verification',
            element: <IdentityVerification />,
          },
          {
            path: '/contracts/:id',
            element: <ContractSigning />,
          },
          {
            path: '/payment',
            element: <Payment />,
          },
    ],
  },
  {
    path: '/admin',
    element: <DashboardLayout />,
    children: [
      {
        path: 'dashboard',
        element: <AdminDashboard />,
      },
      {
        path: 'users',
        element: <UserManagement />,
      },
      {
        path: 'apartments',
        element: <ApartmentManagement />,
      },
      {
        path: 'identity-verifications',
        element: <IdentityVerificationReview />,
      },
      {
        path: 'rental-requests',
        element: <RentalRequestsManagement />,
      },
      {
        path: 'contracts',
        element: <ContractManagement />,
      },
      {
        path: 'reviews',
        element: <ReviewsManagement />,
      },
      {
        path: 'support/tickets',
        element: <AdminSupportTickets />,
      },
      {
        path: 'reports',
        element: <AdminReports />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default route;
