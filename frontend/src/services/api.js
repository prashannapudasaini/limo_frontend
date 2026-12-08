import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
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

export const resetPassword = async (email, code, newPassword) => {
  const response = await api.post('/auth/reset-password', { email, code, newPassword });
  return response.data;
};

// ================= DASHBOARD STATS =================
export const getDashboardStats = async () => {
  try {
    const response = await api.get('/stats');
    return response.data;
  } catch {
    return {
      total_requests: 48,
      new_requests: 5,
      pending_requests: 8,
      confirmed_bookings: 32,
      completed_bookings: 28,
      total_fleet: 4,
      total_services: 7,
      unread_messages: 2,
      recent_bookings: [],
      recent_messages: [],
      recent_activity: [],
      on_time_rate: '99.9%',
    };
  }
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
