import React, { useEffect } from 'react';
import { Routes, Route, useLocation, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import LuxuryConciergeChat from './components/chatbot/LuxuryConciergeChat';
import FloatingVipBar from './components/common/FloatingVipBar';
import MobileVipDock from './components/common/MobileVipDock';

// Public Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import AirportPage from './pages/AirportPage';
import ServiceAreasPage from './pages/ServiceAreasPage';
import VehiclesPage from './pages/VehiclesPage';
import BookingPage from './pages/BookingPage';
import QuotePage from './pages/QuotePage';
import ContactPage from './pages/ContactPage';
import TripReceiptPage from './pages/TripReceiptPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';

// Admin Pages
import AdminLayout from './components/admin/AdminLayout';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminBookingsPage from './pages/admin/AdminBookingsPage';
import AdminPagesPage from './pages/admin/AdminPagesPage';
import AdminServicesPage from './pages/admin/AdminServicesPage';
import AdminFleetPage from './pages/admin/AdminFleetPage';
import AdminMediaPage from './pages/admin/AdminMediaPage';
import AdminPricingPage from './pages/admin/AdminPricingPage';
import AdminAirportsPage from './pages/admin/AdminAirportsPage';
import AdminServiceAreasPage from './pages/admin/AdminServiceAreasPage';
import AdminMessagesPage from './pages/admin/AdminMessagesPage';
import AdminActivityPage from './pages/admin/AdminActivityPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Protected Route for Admin
const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-luxury-bg flex items-center justify-center text-luxury-gold">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-luxury-gold"></div>
      </div>
    );
  }

  return isAuthenticated ? <AdminLayout /> : <Navigate to="/admin/login" replace />;
};

// Public Website Layout
const PublicLayout = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-luxury-bg text-luxury-textPrimary">
      <Navbar />
      <main className="flex-grow">
        <div key={location.pathname} className="page-transition">
          <Outlet />
        </div>
      </main>
      <Footer />
      <LuxuryConciergeChat />
      <FloatingVipBar />
      <MobileVipDock />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/airport-transportation" element={<AirportPage />} />
          <Route path="/service-areas" element={<ServiceAreasPage />} />
          
          {/* Canonical Fleet Route */}
          <Route path="/fleet" element={<VehiclesPage />} />
          <Route path="/vehicles" element={<Navigate to="/fleet" replace />} />
          
          {/* Canonical Booking Route */}
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/book" element={<Navigate to="/booking" replace />} />
          
          {/* Canonical Instant Quote Route */}
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/book-now" element={<Navigate to="/booking" replace />} />
          
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/receipt/:referenceCode" element={<TripReceiptPage />} />
          <Route path="/trip-complete/:referenceCode" element={<TripReceiptPage />} />
          
          {/* Legal Pages & Aliases */}
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
          
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Admin Login Route */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Protected Admin Routes - Standardized & Simplified */}
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="dashboard" element={<Navigate to="/admin" replace />} />
          <Route path="booking-requests" element={<Navigate to="/admin/bookings" replace />} />
          <Route path="bookings" element={<AdminBookingsPage />} />
          <Route path="pages" element={<AdminPagesPage />} />
          <Route path="services" element={<AdminServicesPage />} />
          <Route path="fleet" element={<AdminFleetPage />} />
          <Route path="media" element={<AdminMediaPage />} />
          <Route path="pricing" element={<AdminPricingPage />} />
          <Route path="airports" element={<AdminAirportsPage />} />
          <Route path="service-areas" element={<AdminServiceAreasPage />} />
          <Route path="messages" element={<AdminMessagesPage />} />
          <Route path="activity" element={<AdminActivityPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
