import React, { useEffect, lazy, Suspense } from 'react';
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
import VehicleDetailPage from './pages/VehicleDetailPage';
import Seo from './seo/Seo';
import PassengerRulesPage from './pages/PassengerRulesPage';
import BookingPage from './pages/BookingPage';
import QuotePage from './pages/QuotePage';
import ContactPage from './pages/ContactPage';
import TripReceiptPage from './pages/TripReceiptPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';
import { CustomerAuthProvider } from './context/CustomerAuthContext';
import RequireCustomer from './components/auth/RequireCustomer';

// Customer account pages (small; split so the home page stays light)
const LoginPage = lazy(() => import('./pages/account/AuthPages').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('./pages/account/AuthPages').then((m) => ({ default: m.RegisterPage })));
const VerifyEmailPage = lazy(() => import('./pages/account/AuthPages').then((m) => ({ default: m.VerifyEmailPage })));
const ForgotPasswordPage = lazy(() => import('./pages/account/AuthPages').then((m) => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import('./pages/account/AuthPages').then((m) => ({ default: m.ResetPasswordPage })));
const AccountPage = lazy(() => import('./pages/account/AccountPage'));
const PayPage = lazy(() => import('./pages/account/AccountPage').then((m) => ({ default: m.PayPage })));
const PageFallback = () => <div className="min-h-[60vh] bg-[#0B0B0C]" />;
const Lazy = ({ children }) => <Suspense fallback={<PageFallback />}>{children}</Suspense>;

// Admin pages are code-split: the public site never downloads admin code.
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminResetPasswordPage = lazy(() => import('./pages/admin/AdminResetPasswordPage'));
const AdminOverviewPage = lazy(() => import('./pages/admin/AdminOverviewPage'));
const AdminBookingsPage = lazy(() => import('./pages/admin/AdminBookingsPage'));
const AdminCalendarPage = lazy(() => import('./pages/admin/AdminCalendarPage'));
const AdminCustomersPage = lazy(() => import('./pages/admin/AdminCustomersPage'));
const AdminPaymentsPage = lazy(() => import('./pages/admin/AdminPaymentsPage'));
const AdminReportsPage = lazy(() => import('./pages/admin/AdminReportsPage'));
const AdminTeamPage = lazy(() => import('./pages/admin/AdminTeamPage'));
const AdminPagesPage = lazy(() => import('./pages/admin/AdminPagesPage'));
const AdminServicesPage = lazy(() => import('./pages/admin/AdminServicesPage'));
const AdminFleetPage = lazy(() => import('./pages/admin/AdminFleetPage'));
const AdminMediaPage = lazy(() => import('./pages/admin/AdminMediaPage'));
const AdminPricingPage = lazy(() => import('./pages/admin/AdminPricingPage'));
const AdminAirportsPage = lazy(() => import('./pages/admin/AdminAirportsPage'));
const AdminServiceAreasPage = lazy(() => import('./pages/admin/AdminServiceAreasPage'));
const AdminMessagesPage = lazy(() => import('./pages/admin/AdminMessagesPage'));
const AdminActivityPage = lazy(() => import('./pages/admin/AdminActivityPage'));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'));

const AdminFallback = () => (
  <div className="admin-theme flex min-h-screen items-center justify-center">
    <div className="h-6 w-6 animate-spin rounded-full border-2 border-luxury-border border-t-luxury-gold" aria-label="Loading" />
  </div>
);

const AdminPage = ({ min = 1, children }) => (
  <RequireLevel min={min}>
    <Suspense fallback={<div className="py-16 text-center text-sm text-luxury-textSecondary">Loading</div>}>{children}</Suspense>
  </RequireLevel>
);

// Role gate for routes; the API enforces the same rules server-side.
const LEVEL = { superadmin: 3, manager: 2, dispatcher: 1 };
const RequireLevel = ({ min, children }) => {
  const { user } = useAuth();
  return (LEVEL[user?.role] || 0) >= min ? children : <Navigate to="/admin" replace />;
};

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
      <AdminFallback />
    );
  }

  return isAuthenticated ? <Suspense fallback={<AdminFallback />}><AdminLayout /></Suspense> : <Navigate to="/admin/login" replace />;
};

// Public Website Layout
const PublicLayout = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-luxury-bg text-luxury-textPrimary">
      <Seo />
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
      <CustomerAuthProvider>
      <ScrollToTop />
      <Routes>
        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/airport-transportation" element={<AirportPage />} />
          <Route path="/service-areas" element={<ServiceAreasPage />} />
          
          {/* Canonical Fleet Route & Vehicle Detail Pages */}
          <Route path="/fleet" element={<VehiclesPage />} />
          <Route path="/fleet/:vehicleId" element={<VehicleDetailPage />} />
          <Route path="/vehicle/:vehicleId" element={<VehicleDetailPage />} />
          <Route path="/vehicles" element={<Navigate to="/fleet" replace />} />
          
          {/* Canonical Booking Route */}
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/book" element={<Navigate to="/booking" replace />} />
          
          {/* Canonical Instant Quote Route */}
          <Route path="/quote" element={<QuotePage />} />
          <Route path="/book-now" element={<Navigate to="/booking" replace />} />
          
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/receipt/:referenceCode" element={<RequireCustomer><TripReceiptPage /></RequireCustomer>} />
          <Route path="/trip-complete/:referenceCode" element={<RequireCustomer><TripReceiptPage /></RequireCustomer>} />

          {/* Customer accounts */}
          <Route path="/login" element={<Lazy><LoginPage /></Lazy>} />
          <Route path="/register" element={<Lazy><RegisterPage /></Lazy>} />
          <Route path="/verify-email" element={<Lazy><VerifyEmailPage /></Lazy>} />
          <Route path="/forgot-password" element={<Lazy><ForgotPasswordPage /></Lazy>} />
          <Route path="/reset-password" element={<Lazy><ResetPasswordPage /></Lazy>} />
          <Route path="/account" element={<RequireCustomer><Lazy><AccountPage /></Lazy></RequireCustomer>} />
          <Route path="/pay/:referenceCode" element={<RequireCustomer><Lazy><PayPage /></Lazy></RequireCustomer>} />
          
          {/* Legal Pages & Aliases */}
          <Route path="/passenger-rules" element={<PassengerRulesPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
          
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Admin sign-in and password reset */}
        <Route path="/admin/login" element={<Suspense fallback={<AdminFallback />}><div className="admin-theme"><AdminLoginPage /></div></Suspense>} />
        <Route path="/admin/reset-password" element={<Suspense fallback={<AdminFallback />}><AdminResetPasswordPage /></Suspense>} />

        {/* Protected admin. Nested pages load lazily inside the layout's Suspense. */}
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route index element={<AdminPage><AdminOverviewPage /></AdminPage>} />
          <Route path="dashboard" element={<Navigate to="/admin" replace />} />
          <Route path="booking-requests" element={<Navigate to="/admin/bookings" replace />} />
          <Route path="quotes" element={<Navigate to="/admin/bookings?status=Quote%20Sent" replace />} />
          <Route path="bookings" element={<AdminPage><AdminBookingsPage /></AdminPage>} />
          <Route path="calendar" element={<AdminPage><AdminCalendarPage /></AdminPage>} />
          <Route path="customers" element={<AdminPage><AdminCustomersPage /></AdminPage>} />
          <Route path="messages" element={<AdminPage><AdminMessagesPage /></AdminPage>} />
          <Route path="activity" element={<AdminPage><AdminActivityPage /></AdminPage>} />
          <Route path="payments" element={<AdminPage min={2}><AdminPaymentsPage /></AdminPage>} />
          <Route path="reports" element={<AdminPage min={2}><AdminReportsPage /></AdminPage>} />
          <Route path="fleet" element={<AdminPage min={2}><AdminFleetPage /></AdminPage>} />
          <Route path="pricing" element={<AdminPage min={2}><AdminPricingPage /></AdminPage>} />
          <Route path="pages" element={<AdminPage min={2}><AdminPagesPage /></AdminPage>} />
          <Route path="services" element={<AdminPage min={2}><AdminServicesPage /></AdminPage>} />
          <Route path="airports" element={<AdminPage min={2}><AdminAirportsPage /></AdminPage>} />
          <Route path="service-areas" element={<AdminPage min={2}><AdminServiceAreasPage /></AdminPage>} />
          <Route path="media" element={<AdminPage min={2}><AdminMediaPage /></AdminPage>} />
          <Route path="settings" element={<AdminPage min={2}><AdminSettingsPage /></AdminPage>} />
          <Route path="team" element={<AdminPage min={3}><AdminTeamPage /></AdminPage>} />
        </Route>
      </Routes>
      </CustomerAuthProvider>
    </AuthProvider>
  );
}

export default App;
