/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';

import { useAnalytics } from './hooks/useAnalytics';
import { CookieConsent } from './components/CookieConsent';
import { ExitIntentPopup } from './components/ExitIntentPopup';
import { FirebaseProvider, useFirebase } from './components/FirebaseProvider';
import { LoadingScreen } from './components/LoadingScreen';
import { PageTransitionLoader } from './components/PageTransitionLoader';

// Direct page imports for zero chunk latency & instant SEO rendering (eliminating Soft 404 risk)
import { Home } from './pages/Home';
import { WebsiteDesign } from './pages/WebsiteDesign';
import { CbtForSchools } from './pages/CbtForSchools';
import { About } from './pages/About';
import { FounderBio } from './pages/FounderBio';
import { Academy } from './pages/Academy';
import { PortfolioPage } from './pages/PortfolioPage';
import { ServicesPage } from './pages/ServicesPage';
import { OfferPage } from './pages/OfferPage';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';
import { Blog } from './pages/Blog';
import { BlogPost } from './pages/BlogPost';
import { AuditReportPage } from './pages/AuditReportPage';
import { EduCorePage } from './pages/educore';
import { StockFlowPage } from './pages/stockflow';

// 6 Core Service Pages (SEO Landing Pages)
import { WebDesignAbuja } from './pages/services/WebDesignAbuja';
import { WebDevelopmentAbuja } from './pages/services/WebDevelopmentAbuja';
import { SoftwareDevelopmentAbuja } from './pages/services/SoftwareDevelopmentAbuja';
import { BrandingGraphicDesignAbuja } from './pages/services/BrandingGraphicDesignAbuja';
import { AISolutionsNigeria } from './pages/services/AISolutionsNigeria';
import { BusinessConsultingAbuja } from './pages/services/BusinessConsultingAbuja';

// 6 Core Industry Pages + Hub (SEO Landing Pages)
import { IndustriesIndex } from './pages/industries/IndustriesIndex';
import { IndustryChurches } from './pages/industries/IndustryChurches';
import { IndustrySchools } from './pages/industries/IndustrySchools';
import { IndustryEventPlanners } from './pages/industries/IndustryEventPlanners';
import { IndustryRealEstate } from './pages/industries/IndustryRealEstate';
import { IndustrySMEs } from './pages/industries/IndustrySMEs';
import { IndustryEcommerce } from './pages/industries/IndustryEcommerce';
import { ContactPage } from './pages/ContactPage';

const AppContent = () => {
  useAnalytics();
  const location = useLocation();
  const { loading } = useFirebase();
  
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

  if (loading) {
    return <LoadingScreen message="Initializing digital experience..." />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <PageTransition>
          <Routes>
            {/* Public Core Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<Navigate to="/portfolio" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/about/ikechukwu-uche-jemimah" element={<FounderBio />} />
            <Route path="/about/ikechukwu-uche-jemimah/" element={<FounderBio />} />
            <Route path="/academy" element={<Academy />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/educore" element={<EduCorePage />} />
            <Route path="/educore" element={<Navigate to="/portfolio/educore" replace />} />
            <Route path="/portfolio/stockflow" element={<StockFlowPage />} />
            <Route path="/stockflow" element={<Navigate to="/portfolio/stockflow" replace />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/website-design" element={<WebsiteDesign />} />
            <Route path="/cbt-for-schools" element={<CbtForSchools />} />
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
      </main>
      <Footer />
      <WhatsAppWidget />
      {/* AI floating widget removed: WhatsApp is the only floating widget */}
      <CookieConsent />
      <ExitIntentPopup />
      <PageTransitionLoader />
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
