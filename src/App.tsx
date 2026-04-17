/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { AIConsultant } from './components/AIConsultant';
import { useAnalytics } from './hooks/useAnalytics';
import { CookieConsent } from './components/CookieConsent';
import { ExitIntentPopup } from './components/ExitIntentPopup';
import { FirebaseProvider } from './components/FirebaseProvider';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminLayout } from './components/Admin/AdminLayout';
import { AdminLogin } from './pages/Admin/AdminLogin';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const OurJobs = lazy(() => import('./pages/OurJobs').then(m => ({ default: m.OurJobs })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Academy = lazy(() => import('./pages/Academy').then(m => ({ default: m.Academy })));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then(m => ({ default: m.PortfolioPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const OfferPage = lazy(() => import('./pages/OfferPage').then(m => ({ default: m.OfferPage })));
const AdminDashboard = lazy(() => import('./pages/Admin/Dashboard').then(m => ({ default: m.AdminDashboard })));
const Legal = lazy(() => import('./pages/Legal').then(m => ({ default: m.Legal })));
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })));
const Blog = lazy(() => import('./pages/Blog').then(m => ({ default: m.Blog })));
const BlogPost = lazy(() => import('./pages/BlogPost').then(m => ({ default: m.BlogPost })));

// Admin Pages
const UsersPage = lazy(() => import('./pages/Admin/UsersPage').then(m => ({ default: m.UsersPage })));
const LogsPage = lazy(() => import('./pages/Admin/LogsPage').then(m => ({ default: m.LogsPage })));
const ProcessingPage = lazy(() => import('./pages/Admin/ProcessingPage').then(m => ({ default: m.ProcessingPage })));
const PaymentsPage = lazy(() => import('./pages/Admin/PaymentsPage').then(m => ({ default: m.PaymentsPage })));
const CreditsPage = lazy(() => import('./pages/Admin/CreditsPage').then(m => ({ default: m.CreditsPage })));
const FilesPage = lazy(() => import('./pages/Admin/FilesPage').then(m => ({ default: m.FilesPage })));
const AnalyticsPage = lazy(() => import('./pages/Admin/AnalyticsPage').then(m => ({ default: m.AnalyticsPage })));
const NotificationsPage = lazy(() => import('./pages/Admin/NotificationsPage').then(m => ({ default: m.NotificationsPage })));
const SettingsPage = lazy(() => import('./pages/Admin/SettingsPage').then(m => ({ default: m.SettingsPage })));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-brand-light">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full"
    />
  </div>
);

const AppContent = () => {
  useAnalytics();
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');
  
  React.useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-white">
      {!isAdminPage && <Navbar />}
      <main>
        <Suspense fallback={<LoadingFallback />}>
          <PageTransition>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<OurJobs />} />
              <Route path="/about" element={<About />} />
              <Route path="/academy" element={<Academy />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/2026-offer" element={<OfferPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<Legal type="privacy" />} />
              <Route path="/terms" element={<Legal type="terms" />} />
              
              {/* Admin Auth */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* Admin Protected Routes */}
              <Route path="/admin" element={
                <ProtectedRoute requiredRole="Support">
                  <AdminLayout><AdminDashboard /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/users" element={
                <ProtectedRoute requiredRole="Support">
                  <AdminLayout><UsersPage /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/auth-logs" element={
                <ProtectedRoute requiredRole="Admin">
                  <AdminLayout><LogsPage type="auth" /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/activity-logs" element={
                <ProtectedRoute requiredRole="Support">
                  <AdminLayout><LogsPage type="activity" /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/processing" element={
                <ProtectedRoute requiredRole="Support">
                  <AdminLayout><ProcessingPage /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/payments" element={
                <ProtectedRoute requiredRole="Admin">
                  <AdminLayout><PaymentsPage /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/credits" element={
                <ProtectedRoute requiredRole="Admin">
                  <AdminLayout><CreditsPage /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/files" element={
                <ProtectedRoute requiredRole="Support">
                  <AdminLayout><FilesPage /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/analytics" element={
                <ProtectedRoute requiredRole="Support">
                  <AdminLayout><AnalyticsPage /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/notifications" element={
                <ProtectedRoute requiredRole="Admin">
                  <AdminLayout><NotificationsPage /></AdminLayout>
                </ProtectedRoute>
              } />
              <Route path="/admin/settings" element={
                <ProtectedRoute requiredRole="Super Admin">
                  <AdminLayout><SettingsPage /></AdminLayout>
                </ProtectedRoute>
              } />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </main>
      {!isAdminPage && <Footer />}
      {!isAdminPage && <WhatsAppWidget />}
      {!isAdminPage && <AIConsultant />}
      {!isAdminPage && <CookieConsent />}
      {!isAdminPage && <ExitIntentPopup />}
    </div>
  );
};

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <Router>
      <FirebaseProvider>
        <AppContent />
      </FirebaseProvider>
    </Router>
  );
}
