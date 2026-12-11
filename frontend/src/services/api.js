import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    // Required by the server on cookie-authenticated changes (CSRF defence); a cross-site form cannot send it.
    'X-Requested-With': 'XMLHttpRequest',
  },
  withCredentials: true,
  timeout: 10000,
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('eel_admin_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token expiry
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('eel_admin_token');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

// ================= IN-MEMORY DATA CACHING LAYER =================
const clientDataCache = new Map();
const DEFAULT_TTL_MS = 180 * 1000; // 3 minutes

export const getCachedData = (key) => {
  const item = clientDataCache.get(key);
  if (!item) return null;
  if (Date.now() > item.expiresAt) {
    clientDataCache.delete(key);
    return null;
  }
  return item.data;
};

export const setCachedData = (key, data, ttlMs = DEFAULT_TTL_MS) => {
  clientDataCache.set(key, {
    data,
    expiresAt: Date.now() + ttlMs,
  });
};

export const invalidateCache = (prefix) => {
  if (!prefix) {
    clientDataCache.clear();
    return;
  }
  for (const key of clientDataCache.keys()) {
    if (key.startsWith(prefix)) {
      clientDataCache.delete(key);
    }
  }
};

export const clearApiCache = () => clientDataCache.clear();

const cachedGet = async (url, cacheKey, ttlMs = DEFAULT_TTL_MS) => {
  const cached = getCachedData(cacheKey);
  if (cached !== null) return cached;
  const res = await api.get(url);
  setCachedData(cacheKey, res.data, ttlMs);
  return res.data;
};

// ================= AUTHENTICATION =================
export const loginAdmin = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const logoutAdmin = async () => {
  try {
    await api.post('/auth/logout');
  } catch {
    // ignore
  }
  localStorage.removeItem('eel_admin_token');
};

export const getMe = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

export const requestPasswordReset = async (email) => {
  const response = await api.post('/auth/forgot-password', { email });
  return response.data;
};

export const resetPassword = async (token, newPassword) => {
  const response = await api.post('/auth/reset-password', { token, new_password: newPassword });
  return response.data;
};

// ================= DASHBOARD STATS =================
export const getDashboardStats = async () => {
  // No fallback figures: a failed request must show as an error, never as made-up numbers.
  const response = await api.get('/stats');
  return response.data;
};

// ================= BOOKING REQUESTS =================
export const getBookings = async (params = {}) => {
  const response = await api.get('/bookings', { params });
  return response.data;
};

export const getBooking = async (id) => {
  const response = await api.get(`/bookings/${id}`);
  return response.data;
};

export const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

export const updateBookingStatus = async (id, data) => {
  const response = await api.patch(`/bookings/${id}`, data);
  return response.data;
};

export const deleteBooking = async (id) => {
  const response = await api.delete(`/bookings/${id}`);
  return response.data;
};

export const exportBookingsCsvUrl = () => '/api/bookings/export';

export const exportBookingsCsv = async () => {
  const response = await api.get('/bookings/export', { responseType: 'blob' });
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'everest_quote_requests.csv');
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

// ================= PAGES CMS =================
export const getPages = async () => {
  return cachedGet('/pages', 'pages:all');
};

export const getPage = async (id) => {
  return cachedGet(`/pages/${id}`, `pages:${id}`);
};

export const updatePage = async (id, data) => {
  const response = await api.put(`/pages/${id}`, data);
  invalidateCache('pages');
  return response.data;
};

// ================= SERVICES CMS =================
export const getServices = async () => {
  return cachedGet('/services', 'services:all');
};

export const createService = async (data) => {
  const response = await api.post('/services', data);
  invalidateCache('services');
  return response.data;
};

export const updateService = async (id, data) => {
  const response = await api.put(`/services/${id}`, data);
  invalidateCache('services');
  return response.data;
};

export const deleteService = async (id) => {
  const response = await api.delete(`/services/${id}`);
  invalidateCache('services');
  return response.data;
};

// ================= FLEET CMS =================
export const getFleet = async () => {
  return cachedGet('/fleet', 'fleet:all');
};

export const getAllFleetAdmin = async () => {
  return getFleet();
};

export const createFleetVehicle = async (data) => {
  const response = await api.post('/fleet', data);
  invalidateCache('fleet');
  return response.data;
};

export const updateFleetVehicle = async (id, data) => {
  const response = await api.put(`/fleet/${id}`, data);
  invalidateCache('fleet');
  return response.data;
};

export const deleteFleetVehicle = async (id) => {
  const response = await api.delete(`/fleet/${id}`);
  invalidateCache('fleet');
  return response.data;
};

// ================= MEDIA LIBRARY =================
export const getMedia = async (params = {}) => {
  const response = await api.get('/media', { params });
  return response.data;
};

export const uploadMedia = async (data) => {
  const response = await api.post('/media', data);
  return response.data;
};

export const updateMedia = async (id, data) => {
  const response = await api.put(`/media/${id}`, data);
  return response.data;
};

export const deleteMedia = async (id) => {
  const response = await api.delete(`/media/${id}`);
  return response.data;
};

// ================= PRICING MANAGEMENT =================
export const getPricing = async () => {
  return cachedGet('/pricing', 'pricing:all');
};

export const calculateInstantQuote = async (data) => {
  const response = await api.post('/pricing/calculate', data);
  return response.data;
};

export const createPricing = async (data) => {
  const response = await api.post('/pricing', data);
  invalidateCache('pricing');
  return response.data;
};

export const updatePricing = async (id, data) => {
  const response = await api.put(`/pricing/${id}`, data);
  invalidateCache('pricing');
  return response.data;
};

export const deletePricing = async (id) => {
  const response = await api.delete(`/pricing/${id}`);
  invalidateCache('pricing');
  return response.data;
};

// ================= AIRPORTS MANAGEMENT =================
export const getAirports = async () => {
  return cachedGet('/airports', 'airports:all');
};

export const createAirport = async (data) => {
  const response = await api.post('/airports', data);
  invalidateCache('airports');
  return response.data;
};

export const updateAirport = async (id, data) => {
  const response = await api.put(`/airports/${id}`, data);
  invalidateCache('airports');
  return response.data;
};

export const deleteAirport = async (id) => {
  const response = await api.delete(`/airports/${id}`);
  invalidateCache('airports');
  return response.data;
};

// ================= SERVICE AREAS MANAGEMENT =================
export const getServiceAreas = async () => {
  return cachedGet('/service-areas', 'service-areas:all');
};

export const createServiceArea = async (data) => {
  const response = await api.post('/service-areas', data);
  invalidateCache('service-areas');
  return response.data;
};

export const updateServiceArea = async (id, data) => {
  const response = await api.put(`/service-areas/${id}`, data);
  invalidateCache('service-areas');
  return response.data;
};

export const deleteServiceArea = async (id) => {
  const response = await api.delete(`/service-areas/${id}`);
  invalidateCache('service-areas');
  return response.data;
};

// ================= CONTACT / MESSAGES =================
export const submitContact = async (contactData) => {
  const response = await api.post('/contact', contactData);
  return response.data;
};

export const getContactMessages = async (params = {}) => {
  const response = await api.get('/contact', { params });
  return response.data;
};

export const markMessageRead = async (id) => {
  const response = await api.patch(`/contact/${id}/read`);
  return response.data;
};

export const updateMessageNotes = async (id, internal_notes) => {
  const response = await api.patch(`/contact/${id}`, { internal_notes });
  return response.data;
};

export const deleteMessage = async (id) => {
  const response = await api.delete(`/contact/${id}`);
  return response.data;
};

// ================= SETTINGS =================
export const getSettings = async () => {
  return cachedGet('/settings', 'settings:singleton');
};

export const updateSettings = async (data) => {
  const response = await api.put('/settings', data);
  invalidateCache('settings');
  return response.data;
};

// ================= ACTIVITY LOGS =================
export const getActivityLogs = async () => {
  const response = await api.get('/activity');
  return response.data;
};

// ================= POST-TRIP GRATUITY & RECEIPT =================
export const getBookingByReference = async (referenceCode) => {
  const response = await api.get(`/bookings/${encodeURIComponent(referenceCode)}`);
  return response.data;
};

export const getBookingReceipt = async (referenceCode) => {
  const response = await api.get(`/bookings/${encodeURIComponent(referenceCode)}/receipt`);
  return response.data;
};

export const submitPostTripGratuity = async (referenceCode, data) => {
  const response = await api.post(`/bookings/${encodeURIComponent(referenceCode)}/gratuity`, data);
  return response.data;
};

// ================= CONCIERGE CHAT =================
export const chatWithConcierge = async (message, history = []) => {
  try {
    const response = await api.post('/chat', { message, history });
    return response.data;
  } catch {
    return {
      reply:
        'Welcome to Everest Executive Limo LLC. We provide private black luxury 2025 Lincoln Navigator L transportation across Hershey, Harrisburg, Lancaster, Lebanon, and airports MDT, PHL, JFK, LGA, EWR, BWI, and DCA. Call or WhatsApp us at +1 (929) 403-7867.',
    };
  }
};

export default api;


// ================= NOTIFICATIONS =================
export const getNotificationSummary = async () => {
  const response = await api.get('/notifications/summary');
  return response.data;
};

export const getNotifications = async (params = {}) => {
  const response = await api.get('/notifications', { params });
  return response.data;
};

export const markNotificationsRead = async ({ ids, type, all } = {}) => {
  const response = await api.post('/notifications/read', { ids, type, all: !!all });
  return response.data;
};

// ================= BUSINESS MODULES =================
export const getCalendar = async (from, to) => {
  const response = await api.get('/admin/calendar', { params: { from, to } });
  return response.data;
};

export const getCustomers = async (params = {}) => {
  const response = await api.get('/admin/customers', { params });
  return response.data;
};

export const getCustomer = async (email) => {
  const response = await api.get('/admin/customers/detail', { params: { email } });
  return response.data;
};

export const getPayments = async (params = {}) => {
  const response = await api.get('/admin/payments', { params });
  return response.data;
};

export const getReportSummary = async (params = {}) => {
  const response = await api.get('/admin/reports/summary', { params });
  return response.data;
};

export const getOverview = async () => {
  const response = await api.get('/admin/overview');
  return response.data;
};

// ================= TEAM & PERMISSIONS =================
export const getTeam = async () => {
  const response = await api.get('/admin/team');
  return response.data;
};

export const createTeamMember = async (data) => {
  const response = await api.post('/admin/team', data);
  return response.data;
};

export const updateTeamMember = async (id, data) => {
  const response = await api.patch(`/admin/team/${id}`, data);
  return response.data;
};


// ================= CUSTOMER ACCOUNTS (session cookie, HttpOnly) =================
export const customerRegister = (data) => api.post('/customer/register', data).then((r) => r.data);
export const customerVerifyEmail = (email, code) => api.post('/customer/verify-email', { email, code }).then((r) => r.data);
export const customerResendVerification = (email) => api.post('/customer/resend-verification', { email }).then((r) => r.data);
export const customerLogin = (email, password) => api.post('/customer/login', { email, password }).then((r) => r.data);
export const customerLogout = () => api.post('/customer/logout').then((r) => r.data);
export const customerMe = () => api.get('/customer/me').then((r) => r.data.customer);
export const customerUpdateProfile = (data) => api.patch('/customer/me', data).then((r) => r.data.customer);
export const customerForgotPassword = (email) => api.post('/customer/forgot-password', { email }).then((r) => r.data);
export const customerResetPassword = (email, token, password) =>
  api.post('/customer/reset-password', { email, token, password }).then((r) => r.data);
export const customerChangePassword = (current_password, new_password) =>
  api.post('/customer/change-password', { current_password, new_password }).then((r) => r.data);
export const customerBookings = () => api.get('/customer/bookings').then((r) => r.data.bookings);

// ================= PAYMENTS =================
export const getZelleInstructions = (ref) => api.get(`/payments/zelle/${encodeURIComponent(ref)}`).then((r) => r.data);
export const reportZelleSent = (ref, confirmation) =>
  api.post(`/payments/zelle/${encodeURIComponent(ref)}/sent`, { confirmation: confirmation || null }).then((r) => r.data);
export const reviewZellePayment = (ref, received, note) =>
  api.post(`/payments/zelle/${encodeURIComponent(ref)}/review`, { received, note: note || null }).then((r) => r.data);
export const createCardCheckout = (reference_code) =>
  api.post('/payments/create-checkout-session', { reference_code }).then((r) => r.data);

// Friendly message from an API error.
export const apiErrorMessage = (err, fallback = 'Something went wrong. Please try again.') => {
  const detail = err?.response?.data?.detail;
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail) && detail[0]?.msg) return 'Please check the form and try again.';
  return fallback;
};
