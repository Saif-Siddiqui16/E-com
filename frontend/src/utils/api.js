import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Automatically add token to every request if it exists
API.interceptors.request.use((config) => {
  const adminToken = localStorage.getItem('admin_token');
  const userToken = localStorage.getItem('user_token');

  // Admin-only paths: config panel, user list management
  const isAdminPath = config.url.includes('/admin') ||
                      config.url.includes('/config') ||
                      config.url.includes('/auth/users');

  // Product writes (create/update/delete) need admin token; public reads don't
  const isAdminProductWrite = config.url.includes('/products') &&
                              ['post', 'put', 'delete'].includes(config.method?.toLowerCase());

  // Offers writes are admin-only
  const isAdminOfferWrite = config.url.includes('/offers') &&
                            ['post', 'put', 'delete'].includes(config.method?.toLowerCase());

  // Admin fetching ALL orders (used securely in AdminOrders & AdminDashboard)
  const isAdminOrdersFetch = config.url === '/orders' && config.method?.toLowerCase() === 'get';

  // Admin order status update is also admin-only
  const isAdminOrderWrite = config.url.startsWith('/orders/') &&
                            ['put', 'delete'].includes(config.method?.toLowerCase());

  // Upload endpoint is used by admin panels
  const isAdminUpload = config.url.includes('/upload') &&
                        ['post', 'put', 'delete'].includes(config.method?.toLowerCase());

  if (
    adminToken &&
    (
      isAdminPath ||
      isAdminProductWrite ||
      isAdminOfferWrite ||
      isAdminOrdersFetch ||
      isAdminOrderWrite ||
      isAdminUpload
    )
  ) {
    config.headers.Authorization = `Bearer ${adminToken}`;
  } else if (userToken) {
    // User token always wins for placing orders, fetching own orders, etc.
    config.headers.Authorization = `Bearer ${userToken}`;
  } else if (adminToken) {
    // Fallback: admin browsing without user session
    config.headers.Authorization = `Bearer ${adminToken}`;
  }

  return config;
});

export default API;
