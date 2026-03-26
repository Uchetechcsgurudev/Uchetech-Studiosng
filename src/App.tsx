/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { AIConsultant } from './components/AIConsultant';
import { Home } from './pages/Home';
import { OurJobs } from './pages/OurJobs';
import { About } from './pages/About';
import { Academy } from './pages/Academy';
import { PortfolioPage } from './pages/PortfolioPage';
import { ContactPage } from './pages/ContactPage';
import { ServicesPage } from './pages/ServicesPage';
import { OfferPage } from './pages/OfferPage';
import { AdminDashboard } from './pages/Admin/Dashboard';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { useAnalytics } from './hooks/useAnalytics';
import { CookieConsent } from './components/CookieConsent';
import { ExitIntentPopup } from './components/ExitIntentPopup';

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
        <PageTransition>
          <Routes>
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
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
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
      <AppContent />
    </Router>
  );
}
