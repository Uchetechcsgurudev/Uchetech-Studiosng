/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { AIConsultant } from './components/AIConsultant';
import { useAnalytics } from './hooks/useAnalytics';
import { CookieConsent } from './components/CookieConsent';
import { ExitIntentPopup } from './components/ExitIntentPopup';
import { FirebaseProvider } from './components/FirebaseProvider';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));
const OurJobs = lazy(() => import('./pages/OurJobs').then(m => ({ default: m.OurJobs })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));
const Academy = lazy(() => import('./pages/Academy').then(m => ({ default: m.Academy })));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then(m => ({ default: m.PortfolioPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const OfferPage = lazy(() => import('./pages/OfferPage').then(m => ({ default: m.OfferPage })));
const Legal = lazy(() => import('./pages/Legal').then(m => ({ default: m.Legal })));
const NotFound = lazy(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })));
const Blog = lazy(() => import('./pages/Blog').then(m => ({ default: m.Blog })));
const BlogPost = lazy(() => import('./pages/BlogPost').then(m => ({ default: m.BlogPost })));
const AuditReportPage = lazy(() => import('./pages/AuditReportPage').then(m => ({ default: m.AuditReportPage })));

// 6 Core Service Pages (SEO Optimized)
const WebDesignAbuja = lazy(() => import('./pages/services/WebDesignAbuja').then(m => ({ default: m.WebDesignAbuja })));
const WebDevelopmentAbuja = lazy(() => import('./pages/services/WebDevelopmentAbuja').then(m => ({ default: m.WebDevelopmentAbuja })));
const SoftwareDevelopmentAbuja = lazy(() => import('./pages/services/SoftwareDevelopmentAbuja').then(m => ({ default: m.SoftwareDevelopmentAbuja })));
const BrandingGraphicDesignAbuja = lazy(() => import('./pages/services/BrandingGraphicDesignAbuja').then(m => ({ default: m.BrandingGraphicDesignAbuja })));
const AISolutionsNigeria = lazy(() => import('./pages/services/AISolutionsNigeria').then(m => ({ default: m.AISolutionsNigeria })));
const BusinessConsultingAbuja = lazy(() => import('./pages/services/BusinessConsultingAbuja').then(m => ({ default: m.BusinessConsultingAbuja })));

// 6 Core Industry Pages + Hub (SEO Optimized)
const IndustriesIndex = lazy(() => import('./pages/industries/IndustriesIndex').then(m => ({ default: m.IndustriesIndex })));
const IndustryChurches = lazy(() => import('./pages/industries/IndustryChurches').then(m => ({ default: m.IndustryChurches })));
const IndustrySchools = lazy(() => import('./pages/industries/IndustrySchools').then(m => ({ default: m.IndustrySchools })));
const IndustryEventPlanners = lazy(() => import('./pages/industries/IndustryEventPlanners').then(m => ({ default: m.IndustryEventPlanners })));
const IndustryRealEstate = lazy(() => import('./pages/industries/IndustryRealEstate').then(m => ({ default: m.IndustryRealEstate })));
const IndustrySMEs = lazy(() => import('./pages/industries/IndustrySMEs').then(m => ({ default: m.IndustrySMEs })));
const IndustryEcommerce = lazy(() => import('./pages/industries/IndustryEcommerce').then(m => ({ default: m.IndustryEcommerce })));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-brand-light">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      className="w-12 h-12 border-4 border-brand-red border-t-transparent rounded-full"
    />
  </div>
);

const AppContent = () => {
  useAnalytics();
  const location = useLocation();
  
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
      <Navbar />
      <main>
        <Suspense fallback={<LoadingFallback />}>
          <PageTransition>
            <Routes>
              {/* Public Core Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Navigate to="/portfolio" replace />} />
              <Route path="/about" element={<About />} />
              <Route path="/academy" element={<Academy />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/2026-offer" element={<OfferPage />} />
              <Route path="/audit-report" element={<AuditReportPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<Legal type="privacy" />} />
              <Route path="/terms" element={<Legal type="terms" />} />
              
              {/* 6 Dedicated Service SEO Routes */}
              <Route path="/web-design-abuja" element={<WebDesignAbuja />} />
              <Route path="/web-development-abuja" element={<WebDevelopmentAbuja />} />
              <Route path="/software-development-abuja" element={<SoftwareDevelopmentAbuja />} />
              <Route path="/branding-graphic-design-abuja" element={<BrandingGraphicDesignAbuja />} />
              <Route path="/ai-solutions-nigeria" element={<AISolutionsNigeria />} />
              <Route path="/business-consulting-abuja" element={<BusinessConsultingAbuja />} />

              {/* 6 Dedicated Industry SEO Routes */}
              <Route path="/industries" element={<IndustriesIndex />} />
              <Route path="/industries/churches" element={<IndustryChurches />} />
              <Route path="/industries/schools" element={<IndustrySchools />} />
              <Route path="/industries/event-planners" element={<IndustryEventPlanners />} />
              <Route path="/industries/real-estate" element={<IndustryRealEstate />} />
              <Route path="/industries/smes" element={<IndustrySMEs />} />
              <Route path="/industries/ecommerce" element={<IndustryEcommerce />} />

              {/* Fallback */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </PageTransition>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppWidget />
      <AIConsultant />
      <CookieConsent />
      <ExitIntentPopup />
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
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <FirebaseProvider>
      <Router>
        <AppContent />
      </Router>
    </FirebaseProvider>
  );
}
