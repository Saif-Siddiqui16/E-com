import React from 'react'; 

import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { safeGetLocalStorage } from './utils/storage';

// Layout & Common
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ScrollToTop from './components/ScrollToTop';

// Public Pages
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductPage from './pages/ProductPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';

// Admin Components
import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import AdminDashboard from './admin/AdminDashboard';
import AdminProducts from './admin/AdminProducts';
import AdminConfig from './admin/AdminConfig';
import AdminOffers from './admin/AdminOffers';
import AdminOrders from './admin/AdminOrders';
import AdminCustomers from './admin/AdminCustomers';
import AdminSettings from './admin/AdminSettings';

// User Components
import UserLogin from './user/UserLogin';
import UserRegister from './user/UserRegister';
import UserDashboard from './user/UserDashboard';

const ProtectedRoute = ({ children }) => {
  const isAuth = safeGetLocalStorage('admin_auth') === 'true';
  return isAuth ? (children || <Outlet />) : <Navigate to="/admin/login" replace />;
};

const UserProtectedRoute = ({ children }) => {
  const isAuth = safeGetLocalStorage('user_auth') === 'true';
  return isAuth ? (children || <Outlet />) : <Navigate to="/user/login" replace />;
};

const MainLayout = () => (
  <div className="flex flex-col min-h-screen font-sans overflow-x-hidden">
    <Navbar />
    <main className="flex-grow">
      <Outlet />
    </main>
    <Footer />
    <CartDrawer />
  </div>
);

import { Toaster } from 'react-hot-toast';

import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <CartProvider>
      <Toaster position="top-right" reverseOrder={false} />
      <ScrollToTop />
      <Routes>
        {/* Admin Section */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="offers" element={<AdminOffers />} />
          <Route path="config" element={<AdminConfig />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        {/* Public Storefront Section */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-success" element={<OrderConfirmationPage />} />
        </Route>

        {/* User Login & Register (Independent Full-screen) */}
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/register" element={<UserRegister />} />

        {/* User Dashboard (Independent Full-screen Layout) */}
        <Route 
          path="/user/dashboard" 
          element={
            <UserProtectedRoute>
              <UserDashboard />
            </UserProtectedRoute>
          } 
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </CartProvider>
    </LanguageProvider>
  );
}

export default App;
