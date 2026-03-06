import React, { useEffect } from 'react';
import { Portfolio } from '../components/Portfolio';
import { SEO } from '../components/SEO';

export const OurJobs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-20">
      <SEO 
        title="Our Jobs | Portfolio"
        description="Explore our portfolio of successful projects for wedding planners, fashion brands, and SMEs. See how we engineer digital success."
        keywords="Uchetech portfolio, web development projects, branding case studies, digital agency work"
      />
      <Portfolio />
    </div>
  );
};
