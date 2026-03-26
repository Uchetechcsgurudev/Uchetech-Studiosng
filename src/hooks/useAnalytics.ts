import { useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import ReactGA from 'react-ga4';

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || 'G-T7SVG0T33F';

export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    if (GA_MEASUREMENT_ID) {
      ReactGA.initialize(GA_MEASUREMENT_ID);
    }
  }, []);

  useEffect(() => {
    if (GA_MEASUREMENT_ID) {
      ReactGA.send({ 
        hitType: 'pageview', 
        page: location.pathname + location.search,
        title: document.title 
      });
    }

    // Ping local backend for system tracking
    fetch('/api/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: location.pathname + location.search })
    }).catch(err => console.error('Tracking error:', err));
  }, [location]);

  const trackEvent = useCallback((category: string, action: string, label?: string) => {
    if (GA_MEASUREMENT_ID) {
      ReactGA.event({
        category,
        action,
        label,
      });
    }
  }, []);

  return { trackEvent };
};
